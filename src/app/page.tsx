import Link from "next/link";

const pages = [
  {
    href: "/lizenzbedingungen",
    title: "Lizenzbedingungen",
    description:
      "Lizenz- und Nutzungsbedingungen für die ESYSYNC CMS-Freilizenz.",
  },
  {
    href: "/impressum",
    title: "Impressum",
    description:
      "Angaben gemäß gesetzlicher Vorgaben zur Anbieterkennzeichnung.",
  },
];

export default function Home() {
  return (
    <div>
      <div className="mb-12">
        <h1 className="mb-3 text-4xl font-bold tracking-tight">
          Rechtliche Informationen
        </h1>
        <p className="text-lg text-muted">
          Hier finden Sie alle rechtlichen Dokumente und Vereinbarungen.
        </p>
      </div>
      <div className="grid gap-4">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="group rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <h2 className="mb-2 text-xl font-semibold tracking-tight group-hover:text-accent transition-colors">
              {page.title}
            </h2>
            <p className="text-sm text-muted">{page.description}</p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
              Lesen &rarr;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
