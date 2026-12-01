// A deliberately small, HTML-escaping renderer for our local editorial content.
// Supports paragraphs, h2/h3 headings, emphasis and HTTPS links; raw HTML is text.
export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function inline(markdown) {
  return escapeHtml(markdown)
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

export function renderArticleBody(markdown, figures = []) {
  return markdown.trim().split(/\r?\n\s*\r?\n/).map((block) => {
    if (/^# /.test(block)) return ""; // The page owns its single h1.
    const heading = block.match(/^(#{2,3}) (.+)$/);
    if (heading) {
      const figure = figures.find(({ before }) => heading[2].startsWith(before));
      const photos = figure?.photos.map((photo) => `<figure><img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"><figcaption>${escapeHtml(photo.caption)}</figcaption></figure>`).join("") ?? "";
      const photo = figure?.photos.length > 1 ? `<div class="article-photo-grid">${photos}</div>` : photos;
      return `${photo}<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`;
    }
    return `<p>${inline(block.replace(/\r?\n/g, " "))}</p>`;
  }).join("\n");
}
