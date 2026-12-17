/**
 * Liens internes dans les textes des fichiers copy : « [libellé](/fr/chemin/) ».
 * `linkify` rend le HTML (texte échappé, liens soulignés `.inline-link`, à poser avec set:html),
 * `stripLinks` rend le texte seul (JSON-LD, attributs, lecteurs qui n'acceptent pas de HTML).
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function linkify(text: string | undefined): string {
  if (!text) return "";
  let html = "";
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const index = match.index ?? 0;
    html += escapeHtml(text.slice(last, index));
    html += `<a href="${escapeHtml(match[2])}" class="inline-link">${escapeHtml(match[1])}</a>`;
    last = index + match[0].length;
  }
  return html + escapeHtml(text.slice(last));
}

export function stripLinks(text: string | undefined): string {
  return (text ?? "").replace(LINK, "$1");
}
