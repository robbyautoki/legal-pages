import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lizenzbedingungen - Legal Pages",
  description: "Lizenzbedingungen und Nutzungsrechte",
};

const sections = [
  { id: "geltungsbereich", title: "1. Geltungsbereich" },
  { id: "lizenzgewaehrung", title: "2. Lizenzgewährung" },
  { id: "nutzungsrechte", title: "3. Nutzungsrechte" },
  { id: "einschraenkungen", title: "4. Einschränkungen" },
  { id: "geistiges-eigentum", title: "5. Geistiges Eigentum" },
  { id: "gewaehrleistung", title: "6. Gewährleistung" },
  { id: "haftung", title: "7. Haftungsbeschränkung" },
  { id: "kuendigung", title: "8. Kündigung" },
  { id: "schlussbestimmungen", title: "9. Schlussbestimmungen" },
];

export default function Lizenzbedingungen() {
  return (
    <div className="flex gap-12">
      {/* Table of Contents - Sidebar */}
      <aside className="hidden lg:block sticky top-24 h-fit w-56 shrink-0">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
          Inhalt
        </p>
        <nav className="flex flex-col gap-1.5">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <article className="min-w-0 flex-1">
        <header className="mb-10">
          <h1 className="mb-3 text-4xl font-bold tracking-tight">
            Lizenzbedingungen
          </h1>
          <p className="text-sm text-muted">
            Zuletzt aktualisiert: Februar 2026
          </p>
        </header>

        <div className="space-y-10 text-[15px] leading-relaxed text-foreground/90">
          <section id="geltungsbereich">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              1. Geltungsbereich
            </h2>
            <p>
              Diese Lizenzbedingungen (&ldquo;Bedingungen&rdquo;) gelten für
              die Nutzung der von [Firmenname] (&ldquo;Lizenzgeber&rdquo;)
              bereitgestellten Software, Dienstleistungen und digitalen
              Produkte. Mit der Installation, dem Zugriff oder der Nutzung
              unserer Produkte erklären Sie sich mit diesen Bedingungen
              einverstanden.
            </p>
          </section>

          <section id="lizenzgewaehrung">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              2. Lizenzgewährung
            </h2>
            <p>
              Vorbehaltlich der Einhaltung dieser Bedingungen gewährt Ihnen der
              Lizenzgeber eine beschränkte, nicht-exklusive, nicht
              übertragbare, widerrufliche Lizenz zur Nutzung der Software für
              Ihre internen Geschäftszwecke oder persönlichen Zwecke.
            </p>
            <p className="mt-3">
              Die Lizenz wird pro Benutzer oder pro Gerät erteilt, wie in der
              entsprechenden Bestellbestätigung oder dem Lizenzschlüssel
              angegeben.
            </p>
          </section>

          <section id="nutzungsrechte">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              3. Nutzungsrechte
            </h2>
            <p>Im Rahmen dieser Lizenz sind Sie berechtigt:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-foreground/80">
              <li>
                Die Software auf der vereinbarten Anzahl von Geräten zu
                installieren und zu nutzen.
              </li>
              <li>
                Sicherungskopien der Software für Archivierungszwecke zu
                erstellen.
              </li>
              <li>
                Die Software im Rahmen der dokumentierten Funktionalität zu
                verwenden.
              </li>
            </ul>
          </section>

          <section id="einschraenkungen">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              4. Einschränkungen
            </h2>
            <p>Es ist Ihnen nicht gestattet:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-foreground/80">
              <li>
                Die Software zu dekompilieren, zu disassemblieren oder auf
                andere Weise zurückzuentwickeln.
              </li>
              <li>
                Die Software zu vermieten, zu verleasen, zu verleihen oder
                unterzulizenzieren.
              </li>
              <li>
                Die Software zu modifizieren oder abgeleitete Werke zu
                erstellen.
              </li>
              <li>
                Urheberrechts- oder andere Eigentumshinweise zu entfernen.
              </li>
              <li>
                Die Software für rechtswidrige Zwecke zu verwenden.
              </li>
            </ul>
          </section>

          <section id="geistiges-eigentum">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              5. Geistiges Eigentum
            </h2>
            <p>
              Die Software und alle damit verbundenen geistigen
              Eigentumsrechte verbleiben beim Lizenzgeber. Diese Bedingungen
              gewähren Ihnen kein Eigentum an der Software, sondern lediglich
              ein eingeschränktes Nutzungsrecht gemäß den hier festgelegten
              Bedingungen.
            </p>
          </section>

          <section id="gewaehrleistung">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              6. Gewährleistung
            </h2>
            <p>
              Die Software wird &ldquo;wie besehen&rdquo; und &ldquo;wie
              verfügbar&rdquo; bereitgestellt. Der Lizenzgeber übernimmt keine
              Gewährleistung hinsichtlich der Eignung der Software für einen
              bestimmten Zweck, der Marktgängigkeit oder der
              Nichtverletzung von Rechten Dritter.
            </p>
          </section>

          <section id="haftung">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              7. Haftungsbeschränkung
            </h2>
            <p>
              Der Lizenzgeber haftet nicht für indirekte, zufällige, besondere,
              Folge- oder Strafschäden, die sich aus der Nutzung oder
              Unmöglichkeit der Nutzung der Software ergeben. Die
              Gesamthaftung des Lizenzgebers ist auf den Betrag beschränkt, den
              Sie für die Lizenz gezahlt haben.
            </p>
          </section>

          <section id="kuendigung">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              8. Kündigung
            </h2>
            <p>
              Diese Lizenz kann von jeder Partei mit einer Frist von 30 Tagen
              schriftlich gekündigt werden. Bei Verstoß gegen diese
              Bedingungen kann der Lizenzgeber die Lizenz mit sofortiger
              Wirkung kündigen. Nach Kündigung sind Sie verpflichtet, alle
              Kopien der Software zu vernichten.
            </p>
          </section>

          <section id="schlussbestimmungen">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              9. Schlussbestimmungen
            </h2>
            <p>
              Diese Bedingungen unterliegen dem Recht der Bundesrepublik
              Deutschland. Gerichtsstand ist [Stadt], Deutschland. Sollte eine
              Bestimmung dieser Bedingungen unwirksam sein, bleiben die
              übrigen Bestimmungen davon unberührt.
            </p>
            <p className="mt-3">
              Bei Fragen zu diesen Lizenzbedingungen wenden Sie sich bitte an:{" "}
              <a
                href="mailto:legal@example.com"
                className="text-accent underline underline-offset-2 hover:text-accent/80"
              >
                legal@example.com
              </a>
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
