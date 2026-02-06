import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum - ESYSYNC",
  description: "Impressum der AVANTO VR Solutions GmbH",
};

const sections = [
  { id: "anbieter", title: "Anbieterkennzeichnung" },
  { id: "inhalt", title: "Inhalt des Onlineangebotes" },
  { id: "urheberrecht", title: "Urheberrecht" },
  { id: "fremdinhalte", title: "Haftungsausschluss Fremdinhalte" },
  { id: "abmahnung", title: "Keine Abmahnung ohne Kontakt" },
  { id: "bildnachweis", title: "Bildnachweis" },
];

export default function Impressum() {
  return (
    <div className="flex gap-12">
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

      <article className="min-w-0 flex-1">
        <header className="mb-10">
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Impressum
          </h1>
          <p className="text-sm font-medium text-muted uppercase tracking-wide">
            Haftungsausschluss und inhaltliche Verantwortung
          </p>
          <p className="mt-2 text-sm text-muted">
            Dies ist die geschäftliche Webseite der AVANTO VR Solutions GmbH
          </p>
        </header>

        <div className="space-y-10 text-[15px] leading-relaxed text-foreground/90">
          <section id="anbieter">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Anbieterkennzeichnung
            </h2>
            <p className="mb-2 text-sm text-muted">
              Gegenstand des Unternehmens: Entwicklung, Vertrieb und Verkauf
              von 360&deg; Lösungen.
            </p>
            <div className="rounded-lg border border-border bg-surface p-6 space-y-1">
              <p className="font-semibold text-foreground">
                AVANTO VR Solutions GmbH
              </p>
              <p>Otto-Lilienthal-Str. 20</p>
              <p>28199 Bremen</p>
              <div className="pt-3 space-y-1">
                <p>Handelsregister Bremen: HRB 32233</p>
                <p>Geschäftsführender Gesellschafter: Claudio Schröder</p>
              </div>
              <div className="pt-3 space-y-1">
                <p>
                  Telefon:{" "}
                  <a
                    href="tel:+494214089 2380"
                    className="text-accent underline underline-offset-2 hover:text-accent/80"
                  >
                    +49 421 4089 2380
                  </a>
                </p>
                <p>
                  E-Mail:{" "}
                  <a
                    href="mailto:info@avanto-vr.com"
                    className="text-accent underline underline-offset-2 hover:text-accent/80"
                  >
                    info@avanto-vr.com
                  </a>
                </p>
                <p>
                  Web:{" "}
                  <a
                    href="https://www.avanto-vr.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline underline-offset-2 hover:text-accent/80"
                  >
                    www.avanto-vr.com
                  </a>
                </p>
              </div>
              <div className="pt-3">
                <p>USt-IdNr.: DE280062948</p>
              </div>
            </div>
            <p className="mt-4">
              Verantwortlich für den Inhalt dieser Webseite: AVANTO VR
              Solutions GmbH
            </p>
          </section>

          <section id="inhalt">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Inhalt des Onlineangebotes
            </h2>
            <p>
              Der Autor übernimmt keinerlei Gewähr für die Aktualität,
              Korrektheit, Vollständigkeit oder Qualität der bereitgestellten
              Informationen. Haftungsansprüche gegen den Autor, welche sich auf
              Schäden materieller oder ideeller Art beziehen, die durch die
              Nutzung oder Nichtnutzung der dargebotenen Informationen bzw.
              durch die Nutzung fehlerhafter und unvollständiger Informationen
              verursacht wurden, sind grundsätzlich ausgeschlossen, sofern
              seitens des Autors kein nachweislich vorsätzliches oder grob
              fahrlässiges Verschulden vorliegt.
            </p>
            <p className="mt-3">
              Alle Angebote sind freibleibend und unverbindlich. Der Autor
              behält es sich ausdrücklich vor, Teile der Seiten oder das
              gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu
              ergänzen, zu löschen oder die Veröffentlichung zeitweise oder
              endgültig einzustellen.
            </p>
          </section>

          <section id="urheberrecht">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Urheberrecht
            </h2>
            <p>
              Alle auf dieser Website veröffentlichten Inhalte (Texte,
              Grafiken, Bilder, Layout usw.) unterliegen dem Urheberrecht. Jede
              vom Urheberrechtsgesetz nicht zugelassene Verwertung bedarf
              vorheriger schriftlicher Zustimmung der jeweiligen Berechtigten.
              Dies gilt insbesondere für Bearbeitung, Übersetzung,
              Vervielfältigung, Einspeicherung, Verarbeitung bzw. Wiedergabe
              von Inhalten in Datenbanken oder anderen elektronischen Medien
              und Systemen.
            </p>
            <p className="mt-3">
              Downloads und Fotokopien von Web-Seiten &ndash; nur für den
              persönlichen, privaten, nicht kommerziellen Gebrauch &ndash;
              dürfen grundsätzlich hergestellt werden.
            </p>
            <p className="mt-3">
              Die unerlaubte Reproduktion oder Weitergabe einzelner
              Inhalte oder Seiten wird straf- und zivilrechtlich verfolgt.
            </p>
            <p className="mt-3">
              Das Copyright der Texte bleibt auch nach der Veröffentlichung im
              Internet bei AVANTO VR Solutions GmbH.
            </p>
          </section>

          <section id="fremdinhalte">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Haftungsausschluss für Fremdinhalte
            </h2>
            <p>
              Bei direkten oder indirekten Verweisen auf fremde Internetseiten
              (&ldquo;Links&rdquo;), die außerhalb des
              Verantwortungsbereiches des Autors liegen, würde eine
              Haftungsverpflichtung ausschließlich in dem Fall in Kraft treten,
              in dem der Autor von den Inhalten Kenntnis hat und es ihm
              technisch möglich und zumutbar wäre, die Nutzung im Falle
              rechtswidriger Inhalte zu verhindern.
            </p>
            <p className="mt-3">
              Der Autor erklärt hiermit ausdrücklich, dass zum Zeitpunkt der
              Linksetzung die entsprechenden verlinkten Seiten frei von
              illegalen Inhalten waren. Auf die aktuelle und zukünftige
              Gestaltung, die Inhalte oder die Urheberschaft der gelinkten /
              verknüpften Seiten hat der Autor keinerlei Einfluss. Deshalb
              distanziert er sich hiermit ausdrücklich von allen Inhalten aller
              gelinkten / verknüpften Seiten, die nach der Linksetzung
              verändert wurden.
            </p>
            <p className="mt-3">
              Diese Feststellung gilt für alle innerhalb des eigenen
              Internetangebotes gesetzten Links und Verweise sowie für
              Fremdeinträge in vom Autor eingerichteten Gästebüchern,
              Diskussionsforen und Mailinglisten. Für illegale, fehlerhafte
              oder unvollständige Inhalte und insbesondere für Schäden, die aus
              der Nutzung oder Nichtnutzung solcherart dargebotener
              Informationen entstehen, haftet allein der Anbieter der Seite,
              auf welche verwiesen wurde, nicht derjenige, der über Links auf
              die jeweilige Veröffentlichung lediglich verweist.
            </p>
          </section>

          <section id="abmahnung">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Keine Abmahnung ohne vorherigen nachweisbaren Kontakt
            </h2>
            <p>
              Sollte der Inhalt oder die Aufmachung dieser Seiten fremde Rechte
              Dritter oder gesetzliche Bestimmungen verletzen, so bitten wir um
              eine entsprechende Nachricht ohne Kostennote. Die Beseitigung
              einer möglicherweise von diesen Seiten ausgehenden
              Schutzrecht-Verletzung durch Schutzrecht-Inhaber/Innen selbst
              darf nicht ohne unsere Zustimmung stattfinden.
            </p>
            <p className="mt-3">
              Wir garantieren, dass die zu Recht beanstandeten Passagen
              unverzüglich entfernt werden, ohne dass von Ihrer Seite die
              Einschaltung eines Rechtsbeistandes erforderlich ist. Dennoch von
              Ihnen ohne vorherige Kontaktaufnahme ausgelöste Kosten werden wir
              voll umfänglich zurückweisen und gegebenenfalls Gegenklage wegen
              Verletzung vorgenannter Bestimmungen einreichen.
            </p>
          </section>

          <section id="bildnachweis">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Bildnachweis
            </h2>
            <ul className="list-disc space-y-1.5 pl-6 text-foreground/80">
              <li>iStock.com/Pinkypills</li>
              <li>iStock.com/gilaxia</li>
              <li>iStock.com/PeopleImages</li>
              <li>iStock.com/shapecharge</li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
