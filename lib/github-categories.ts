export type RepositoryCategoryInput = {
  name: string;
  full_name?: string;
  description?: string | null;
  language?: string | null;
  topics?: string[];
};

const has = (text: string, pattern: RegExp) => pattern.test(text);

export function getRepositoryCategory(repo: RepositoryCategoryInput, dossierText = ""): string {
  const name = [repo.name, repo.full_name || ""].join(" ").toLowerCase();
  const metadata = [repo.description || "", repo.language || "", ...(repo.topics || [])].join(" ").toLowerCase();
  const detail = dossierText.toLowerCase();

  // Repository identity takes priority over incidental mentions in a README.
  if (has(name, /\b(bot|whatsapp|telegram|discord|baileys|automation)\b/)) return "Bot & Automation";
  if (has(name, /\b(game|rpg|unity|unreal|modding)\b/)) return "Game & Interactive";
  if (has(name, /\b(ai|aion|llm|agent|neural|cognitive|nexora)\b/)) return "AI & Eksperimen";
  if (has(name, /\b(robot|robotics|iot|embedded|esp32|arduino)\b/)) return "Embedded & Robotics";
  if (has(name, /\b(website|web|site|frontend|backend|landing|tour|travel)\b/)) return "Web Development";
  if (has(name, /\b(flutter|android|ios|mobile|app)\b/)) return "Aplikasi & Tools";
  if (has(name, /\b(video|media|animation|design|creative|content)\b/)) return "Creative & Media";

  if (has(metadata, /\b(bot|whatsapp|telegram|discord|baileys|automation)\b/)) return "Bot & Automation";
  if (has(metadata, /\b(ai|llm|agent|neural|cognitive|rag|nexora|aion)\b/)) return "AI & Eksperimen";
  if (has(metadata, /\b(game|rpg|unity|unreal|modding)\b/)) return "Game & Interactive";
  if (has(metadata, /\b(robot|robotics|iot|embedded|esp32|arduino)\b/)) return "Embedded & Robotics";
  if (has(metadata, /\b(website|web|react|next|frontend|backend|landing)\b/)) return "Web Development";
  if (has(metadata, /\b(flutter|android|ios|mobile|app)\b/)) return "Aplikasi & Tools";

  if (has(detail, /\b(whatsapp|telegram|discord|baileys)\b/) && has(detail, /\b(bot|chat|onboarding|perintah|command|plugin|koneksi cerdas|actor model)\b/)) return "Bot & Automation";
  if (has(detail, /\b(ai|llm|agent|neural|cognitive|rag|nexora|aion)\b/)) return "AI & Eksperimen";
  if (has(detail, /\b(game|rpg|unity|unreal|modding)\b/)) return "Game & Interactive";
  if (has(detail, /\b(robot|robotics|iot|embedded|esp32|arduino)\b/)) return "Embedded & Robotics";
  if (has(detail, /\b(website|web|react|next|frontend|backend|landing)\b/)) return "Web Development";
  if (has(detail, /\b(tutorial|documentation|guide|learning|course)\b/)) return "Tutorial & Dokumentasi";
  if (has([metadata, detail].join(" "), /\b(javascript|typescript|python|node\.js|nodejs|rust|golang|java|php|ruby|software|framework|library)\b/)) return "Software & Coding";

  return "Eksperimen & Lainnya";
}
