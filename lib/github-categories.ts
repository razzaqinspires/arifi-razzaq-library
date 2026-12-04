export type RepositoryCategoryInput = {
  name: string;
  full_name?: string;
  description?: string | null;
  language?: string | null;
  topics?: string[];
};
const has = (text: string, pattern: RegExp) => pattern.test(text);
export function getRepositoryCategory(repo: RepositoryCategoryInput, dossierText = ""): string {
  const text = [repo.name, repo.full_name, repo.description || "", repo.language || "", ...(repo.topics || []), dossierText].join(" ").toLowerCase();
  if (has(text, /\b(bot|whatsapp|telegram|discord|automation|baileys|messaging|chatbot)\b/)) return "Bot & Automation";
  if (has(text, /\b(ai|llm|agent|neural|cognitive|machine learning|rag|nexora|aion|model training)\b/)) return "AI & Eksperimen";
  if (has(text, /\b(flutter|android|ios|mobile|application|app development)\b/)) return "Aplikasi & Tools";
  if (has(text, /\b(game|rpg|unity|unreal|modding|gameplay)\b/)) return "Game & Interactive";
  if (has(text, /\b(robot|robotics|iot|embedded|esp32|arduino|hardware|microcontroller)\b/)) return "Embedded & Robotics";
  if (has(text, /\b(website|web|next\.js|nextjs|react|frontend|backend|landing page|web app)\b/)) return "Web Development";
  if (has(text, /\b(video|media|animation|design|creative|content|rendering)\b/)) return "Creative & Media";
  if (has(text, /\b(tutorial|docs|documentation|guide|learning|course)\b/)) return "Tutorial & Dokumentasi";
  if (has(text, /\b(javascript|typescript|python|node\.js|nodejs|rust|golang|java|php|ruby|software|framework|library)\b/)) return "Software & Coding";
  return "Eksperimen & Lainnya";
}
