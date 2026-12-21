import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  allProjects,
  buildVerifiedPortfolioContext,
  portfolioConfig,
} from './src/config/portfolioConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const VALID_SECTION_IDS = new Set([
  'about',
  'skills',
  'experience',
  'projects',
  'github',
  'education',
  'contact',
]);
const VALID_PROJECT_IDS = new Set(allProjects.map((p) => p.id));
const ALLOWED_LANGUAGES = new Set([
  'Auto',
  'English',
  'Hindi',
  'Marathi',
  'Spanish',
  'French',
  'German',
]);
interface ContactSubmission {
  referenceId: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const recentInquiries: ContactSubmission[] = [];

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_NOT_CONFIGURED');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw === 'GEMINI_API_KEY_NOT_CONFIGURED') {
    return {
      status: 503,
      message:
        'The AI assistant requires a configured GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 502,
      message:
        'Unable to authenticate with Gemini API. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'AI request rate limit reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: 'Unable to process AI request right now. Please try again shortly.',
  };
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');

  app.use(express.json({ limit: '16kb' }));
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // 1. Ask Vaishnavi AI Chat Endpoint
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    try {
      const { message, language, history, mode } = req.body ?? {};
      if (typeof message !== 'string' || message.trim().length === 0 || message.length > 1000) {
        res.status(400).json({ error: 'Please enter a question between 1 and 1000 characters.' });
        return;
      }

      const selectedLang =
        typeof language === 'string' && ALLOWED_LANGUAGES.has(language)
          ? language
          : 'Auto';

      const isMatchMode = mode === 'match';

      const sanitizedHistory: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
      if (Array.isArray(history)) {
        for (const item of history.slice(-10)) {
          if (
            item &&
            (item.role === 'user' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0 &&
            item.text.length <= 2000
          ) {
            sanitizedHistory.push({
              role: item.role,
              parts: [{ text: item.text.trim() }],
            });
          }
        }
      }

      const languageDirective =
        selectedLang === 'Auto'
          ? 'Respond in the same language as the user’s latest message.'
          : `Respond clearly in ${selectedLang}.`;

      const modeDirective = isMatchMode
        ? `The user pasted a role or project idea. Compare it honestly against ONLY the verified skills, AXIOM Techguru experience, certificate, and projects below. Point out exact matches (which skills/projects fit), note anything she is currently learning if relevant, and never claim tools she does not list.`
        : `Write short, plain, natural sentences (around 2–4 sentences). Only use a short list when someone specifically asks for multiple items, and avoid bold-label bullet templates.`;

      const systemInstruction = `You are "Ask My AI", the portfolio assistant for ${portfolioConfig.personal.fullName}.
Answer questions using ONLY the portfolio info below.

RULES:
1. NEVER invent degrees, grades, college names, certificates, dates, metrics, or live URLs that are not listed below.
2. Keep project statuses clear: the 9 React interactive apps are "Completed", while EliteCare AI, ProctorGuard, Society Management System, and PulseCheck are "In Development".
3. If someone asks for something not listed (like a college name, GPA, or unreleased link), just say it isn't listed here and point them to the Contact section.
4. Sound like a real person talking, not a corporate bot or ChatGPT:
   - Skip robotic intros ("Great question!", "Certainly!", "I'd be happy to share!") and skip wrap-up fluff.
   - Avoid AI buzzwords ("spearheaded", "leveraged", "ecosystem", "comprehensive", "passionate about transforming", "delve", "showcase").
   - ${modeDirective}
5. ${languageDirective}

${buildVerifiedPortfolioContext()}`;

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          ...sanitizedHistory,
          { role: 'user', parts: [{ text: message.trim() }] },
        ],
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response received from AI service.' });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 2. AI Smart Search Endpoint
  app.post('/api/ai/search', async (req: Request, res: Response) => {
    try {
      const { query } = req.body ?? {};
      if (typeof query !== 'string' || query.trim().length < 2 || query.length > 300) {
        res.status(400).json({ error: 'Search query must be between 2 and 300 characters.' });
        return;
      }

      const ai = getGeminiClient();
      const systemInstruction = `You are an intelligent portfolio search router for Vaishnavi Anil Waghne's developer portfolio.
Match the user's natural language search query strictly against the verified sections and projects listed below.

Valid section IDs:
- "about": Personal background, interests (technology, programming, dancing, creativity, continuous learning), location (Nagpur), career focus.
- "skills": Frontend (React.js, TypeScript, Tailwind CSS, Material UI, Redux Toolkit, React Native), Backend (Node.js, Express.js, REST APIs, JWT), Databases (MySQL, MongoDB), Tools, Currently Learning (Angular, MEAN Stack, Advanced AI Integration).
- "experience": AXIOM Techguru Full Stack Development Intern responsibilities (React.js dashboards, healthcare apps, REST APIs, MySQL/MongoDB, React Native exploration, AI healthcare features).
- "projects": All featured projects and interactive React applications.
- "github": Real GitHub repositories and activity.
- "education": B.Tech in Computer Science Engineering (Expected Graduation 2027) and certifications.
- "contact": Contact form, internship availability, email & links.

Verified projects:
${allProjects
  .map(
    (p) =>
      `- id: "${p.id}", title: "${p.title}", categories: [${p.categories.join(', ')}], status: "${p.status}", tech: [${p.technologies.join(', ')}], summary: "${p.shortDescription}"`
  )
  .join('\n')}

Return JSON matching the schema with:
- summary: 1-2 concise factual sentences answering the query based strictly on verified portfolio facts.
- matchedSectionIds: relevant valid section IDs (0 to 4 items).
- matchedProjectIds: relevant valid project IDs (0 to 8 items).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: query.trim(),
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'Concise factual summary answering the user query.',
              },
              matchedSectionIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Matching portfolio section IDs.',
              },
              matchedProjectIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Matching portfolio project IDs.',
              },
            },
            required: ['summary', 'matchedSectionIds', 'matchedProjectIds'],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText) as {
        summary?: string;
        matchedSectionIds?: string[];
        matchedProjectIds?: string[];
      };

      const matchedSectionIds = Array.isArray(parsed.matchedSectionIds)
        ? parsed.matchedSectionIds.filter((id) => VALID_SECTION_IDS.has(id))
        : [];
      const matchedProjectIds = Array.isArray(parsed.matchedProjectIds)
        ? parsed.matchedProjectIds.filter((id) => VALID_PROJECT_IDS.has(id))
        : [];

      res.json({
        summary:
          typeof parsed.summary === 'string' && parsed.summary.trim()
            ? parsed.summary.trim()
            : 'Showing matching portfolio sections and projects.',
        matchedSectionIds,
        matchedProjectIds,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 3. Real GitHub Integration Endpoint
  app.get('/api/github', async (req: Request, res: Response) => {
    const queryUsername = typeof req.query.username === 'string' ? req.query.username.trim() : '';
    const configuredUsername = (
      queryUsername ||
      process.env.GITHUB_USERNAME ||
      portfolioConfig.links.githubUsername ||
      ''
    ).trim();

    if (!configuredUsername) {
      res.json({
        configured: false,
        message:
          'GitHub username is not configured yet. Add githubUsername in src/config/portfolioConfig.ts or GITHUB_USERNAME in environment settings, or enter a username below to inspect live GitHub data.',
      });
      return;
    }

    const validGithubUser = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
    if (!validGithubUser.test(configuredUsername)) {
      res.status(400).json({
        configured: true,
        error: 'Invalid GitHub username format.',
      });
      return;
    }

    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'vaishnavi-waghne-portfolio',
    };
    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const encodedUser = encodeURIComponent(configuredUsername);
      const [profileRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodedUser}`, { headers }),
        fetch(
          `https://api.github.com/users/${encodedUser}/repos?sort=updated&per_page=12&type=owner`,
          { headers }
        ),
        fetch(`https://api.github.com/users/${encodedUser}/events/public?per_page=8`, {
          headers,
        }),
      ]);

      if (profileRes.status === 404) {
        res.status(404).json({
          configured: true,
          error: `GitHub user "${configuredUsername}" was not found.`,
        });
        return;
      }

      if (profileRes.status === 403 || profileRes.status === 429) {
        res.status(429).json({
          configured: true,
          error:
            'GitHub API rate limit exceeded. Configure GITHUB_TOKEN on the server or try again later.',
        });
        return;
      }

      if (!profileRes.ok) {
        res.status(502).json({
          configured: true,
          error: `GitHub API returned status ${profileRes.status}.`,
        });
        return;
      }

      const profile = (await profileRes.json()) as {
        login: string;
        name: string | null;
        avatar_url: string;
        html_url: string;
        bio: string | null;
        public_repos: number;
        followers: number;
        following: number;
      };

      const reposRaw = reposRes.ok ? ((await reposRes.json()) as Array<Record<string, unknown>>) : [];
      const eventsRaw = eventsRes.ok
        ? ((await eventsRes.json()) as Array<Record<string, unknown>>)
        : [];

      const languageCounts: Record<string, number> = {};
      let totalStars = 0;
      let totalForks = 0;

      const repositories = reposRaw.map((repo) => {
        const lang = typeof repo.language === 'string' ? repo.language : null;
        if (lang) {
          languageCounts[lang] = (languageCounts[lang] || 0) + 1;
        }
        const stars = Number(repo.stargazers_count) || 0;
        const forks = Number(repo.forks_count) || 0;
        totalStars += stars;
        totalForks += forks;

        return {
          id: Number(repo.id),
          name: String(repo.name || ''),
          description: typeof repo.description === 'string' ? repo.description : null,
          htmlUrl: String(repo.html_url || ''),
          language: lang,
          stars,
          forks,
          updatedAt: String(repo.updated_at || ''),
        };
      });

      const languages = Object.entries(languageCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

      const recentActivity = eventsRaw.slice(0, 6).map((evt) => {
        const repoObj = evt.repo as { name?: string } | undefined;
        return {
          id: String(evt.id || Math.random()),
          type: String(evt.type || 'Event').replace(/Event$/, ''),
          repoName: String(repoObj?.name || ''),
          createdAt: String(evt.created_at || ''),
        };
      });

      res.json({
        configured: true,
        profile: {
          login: profile.login,
          name: profile.name,
          avatarUrl: profile.avatar_url,
          htmlUrl: profile.html_url,
          bio: profile.bio,
          publicRepos: profile.public_repos,
          followers: profile.followers,
          following: profile.following,
        },
        stats: {
          totalStars,
          totalForks,
          publicRepos: profile.public_repos,
        },
        languages,
        repositories,
        recentActivity,
      });
    } catch {
      res.status(502).json({
        configured: true,
        error: 'Unable to reach GitHub API right now.',
      });
    }
  });

  // 4. Functional Contact Form Endpoint
  app.post('/api/contact', (req: Request, res: Response) => {
    const { name, email, subject, message } = req.body ?? {};

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (cleanName.length < 2 || cleanName.length > 100) {
      res.status(400).json({ error: 'Please provide your name (2–100 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail) || cleanEmail.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (cleanSubject.length < 2 || cleanSubject.length > 140) {
      res.status(400).json({ error: 'Please provide a subject (2–140 characters).' });
      return;
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
      res.status(400).json({ error: 'Message must be between 10 and 2000 characters.' });
      return;
    }

    const referenceId = `INQ-${Date.now().toString(36).toUpperCase()}`;
    const submission: ContactSubmission = {
      referenceId,
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      submittedAt: new Date().toISOString(),
    };

    recentInquiries.unshift(submission);
    if (recentInquiries.length > 50) {
      recentInquiries.pop();
    }

    res.status(201).json({
      ok: true,
      referenceId: submission.referenceId,
      submittedAt: submission.submittedAt,
      message: `Thank you, ${cleanName}. Your message has been recorded (Ref: ${referenceId}).`,
    });
  });

  // Vite dev middleware or static dist serving
  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
