export const achievementHeading = "Capaian Kinerja Kami";

export const sealAchievements = [
  { total: 1250, label: "Alumni SEAL" },
  { total: 90, label: "Universitas asal mahasiswa" },
  { total: 140, label: "Mentor profesional" },
  { total: 25, label: "Mitra sektor publik penerima manfaat" },
  { total: 25, label: "Solusi transformasi digital" },
];

const achievementFormatter = new Intl.NumberFormat("id-ID");

export function formatAchievement(total: number) {
  return achievementFormatter.format(total);
}
