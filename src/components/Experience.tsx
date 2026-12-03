import { readFileSync } from "fs";
import path from "path";
import { experiences } from "@/data/experience";
import SectionHeader from "./SectionHeader";

const LOGO_BASE_PX = 45;
const COLUMN_PX = 176;
// 0.5 = equal area, 1 = equal width; in between balances wide wordmarks against compact marks.
const LOGO_SCALE = 0.85;

function logoWidthPercent(src: string) {
  const buf = readFileSync(path.join(process.cwd(), "public", src));
  if (buf.toString("ascii", 1, 4) !== "PNG") throw new Error(`${src}: logo must be a PNG`);
  const aspect = buf.readUInt32BE(16) / buf.readUInt32BE(20);
  return ((LOGO_BASE_PX * aspect ** LOGO_SCALE) / COLUMN_PX) * 100;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

export default function Experience() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader id="experience" title="Research Experience" />
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-10">
          {experiences.map((exp) => (
            <div key={exp.organization} className="w-36 sm:w-44 text-center">
              <div className="h-16 flex items-center justify-center">
                {exp.logo ? (
                  <img
                    src={exp.logo}
                    alt={exp.organization}
                    style={{ width: `${logoWidthPercent(exp.logo)}%` }}
                    className="h-auto"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary text-lg font-semibold flex items-center justify-center">
                    {initials(exp.organization)}
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-sm font-semibold text-text">
                {exp.organization}
              </h3>
              {exp.roles.map((role) => (
                <div key={role.title} className="mt-1 text-sm text-text-secondary leading-relaxed">
                  <p>
                    {role.title}
                    {role.periods.length > 1 && (
                      <span className="whitespace-nowrap">&nbsp;×{role.periods.length}</span>
                    )}
                  </p>
                  {role.periods.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
