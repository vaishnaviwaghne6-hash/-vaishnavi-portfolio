import { portfolioConfig } from '../config/portfolioConfig';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildResumeHtmlDocument(): string {
  const { personal, skills, experience, education, certifications, featuredProjects, interactiveProjects, links } =
    portfolioConfig;

  const skillRows = skills
    .map(
      (cat) =>
        `<p><strong>${escapeHtml(cat.title)}:</strong> ${escapeHtml(
          cat.items.map((i) => i.name).join(', ')
        )}</p>`
    )
    .join('\n');

  const expRows = experience
    .map(
      (exp) => `
      <div class="block">
        <div class="row-head">
          <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.company)}</strong>
          <span>${escapeHtml(exp.period)}</span>
        </div>
        <div class="sub">${escapeHtml(exp.location)}</div>
        <ul>
          ${exp.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('\n');

  const projectRows = featuredProjects
    .map(
      (proj) => `
      <div class="block">
        <div class="row-head">
          <strong>${escapeHtml(proj.title)} — ${escapeHtml(proj.subtitle)}</strong>
          <span>${escapeHtml(proj.status)}</span>
        </div>
        <div class="sub">Stack: ${escapeHtml(proj.technologies.join(', '))}</div>
        <p>${escapeHtml(proj.shortDescription)}</p>
      </div>`
    )
    .join('\n');

  const interactiveList = interactiveProjects.map((p) => p.title).join(', ');

  const eduRows = education
    .map(
      (edu) => `
      <div class="row-head">
        <strong>${escapeHtml(edu.degree)} in ${escapeHtml(edu.field)}</strong>
        <span>${escapeHtml(edu.graduationYear)}</span>
      </div>
      <div class="sub">${escapeHtml(edu.location)}</div>`
    )
    .join('\n');

  const certSection =
    certifications.length > 0
      ? `<h2>Certifications</h2>
         <ul>${certifications
           .map(
             (c) =>
               `<li><strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(
                 c.date
               )})${c.certificateId ? ` · ID: ${escapeHtml(c.certificateId)}` : ''}${
                 c.details ? ` — ${escapeHtml(c.details)}` : ''
               }</li>`
           )
           .join('')}</ul>`
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(personal.fullName)} — Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #18181b; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.5; font-size: 14px; }
    h1 { margin: 0 0 4px; font-size: 26px; letter-spacing: -0.02em; }
    .meta { color: #52525b; font-size: 13px; margin-bottom: 18px; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #e4e4e7; padding-bottom: 4px; margin: 22px 0 10px; color: #4c1d95; }
    .row-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .sub { color: #52525b; font-size: 12.5px; margin-bottom: 6px; }
    .block { margin-bottom: 14px; }
    ul { margin: 4px 0 0 18px; padding: 0; }
    li { margin-bottom: 3px; }
    p { margin: 4px 0 8px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(personal.fullName)}</h1>
  <div class="meta">
    ${escapeHtml(personal.professionalTitle)} &middot; ${escapeHtml(personal.location)} &middot; ${escapeHtml(links.email)} &middot; ${escapeHtml(personal.availability)}
  </div>

  <h2>Summary</h2>
  <p>${escapeHtml(personal.aboutIntro)}</p>

  <h2>Technical Skills</h2>
  ${skillRows}

  <h2>Experience</h2>
  ${expRows}

  <h2>Featured Projects</h2>
  ${projectRows}
  <p><strong>Completed React Interactive Applications:</strong> ${escapeHtml(interactiveList)}</p>

  <h2>Education</h2>
  ${eduRows}

  ${certSection}
</body>
</html>`;
}

export function triggerResumeDownload(): void {
  const html = buildResumeHtmlDocument();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = portfolioConfig.links.resumeFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
