export function applicationLinkError(
  value: string,
  {
    requiredMessage,
    github = false,
  }: { requiredMessage?: string; github?: boolean } = {},
) {
  if (!value) return requiredMessage;
  if (value.length > 1500) return "Gunakan maksimal 1500 karakter.";

  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || !url.hostname) {
      throw new Error();
    }
    if (github && (url.hostname !== "github.com" || url.pathname === "/")) {
      return "Gunakan tautan profil atau repositori GitHub.";
    }
  } catch {
    return "Masukkan tautan lengkap yang dimulai dengan https:// atau http://.";
  }
}
