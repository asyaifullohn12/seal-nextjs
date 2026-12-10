import "../recruitment.css";
export default function MagangLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="recruit">{children}</main>;
}
