import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs } from "./programs";

type Props = {
  program: (typeof programs)[number];
  headingLevel?: "h2" | "h3";
};

export default function ProgramCard({
  program,
  headingLevel: Heading = "h3",
}: Props) {
  const statusId = `program-${program.slug}-status`;

  return (
    <Link
      className={`program-card${program.availability ? " program-card-open" : ""}`}
      id={program.slug}
      href={`/program/${program.slug}`}
      aria-labelledby={`program-${program.slug}`}
      aria-describedby={program.availability ? statusId : undefined}
    >
      <Heading id={`program-${program.slug}`}>{program.name}</Heading>
      <p className="program-summary">{program.summary}</p>
      {program.availability && (
        <span className="program-status" id={statusId}>
          Sedang Dibuka
        </span>
      )}
      <div className="program-card-footer">
        <span>Lihat program</span>
        <ArrowRight size={20} strokeWidth={1.8} aria-hidden />
      </div>
    </Link>
  );
}
