import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lizenzbedingungen - ESYSYNC CMS-Freilizenz",
  description:
    "Lizenz- und Nutzungsbedingungen für die ESYSYNC CMS-Freilizenz der AVANTO VR Solutions GmbH",
};

const sections = [
  { id: "praeambel", title: "Präambel" },
  { id: "nutzungsrechte", title: "§1 Nutzungsrechte" },
  { id: "pflichten", title: "§2 Pflichten des Auftraggebers" },
  { id: "onboarding", title: "§3 Onboarding und Aktivierung" },
  { id: "schnittstelle", title: "§4 Schnittstelle zum Makler-CRM" },
  { id: "kosten", title: "§5 Kosten" },
  { id: "verfuegbarkeit", title: "§6 Verfügbarkeit und Support" },
  { id: "haftung", title: "§7 Haftung" },
  { id: "datenschutz", title: "§8 Datenschutz" },
  { id: "widerruf", title: "§9 Widerruf" },
  { id: "schlussbestimmungen", title: "§10 Schlussbestimmungen" },
];

export default function Lizenzbedingungen() {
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
            Lizenz- und Nutzungsbedingungen für die ESYSYNC CMS-Freilizenz
          </h1>
          <p className="text-sm text-muted">
            AVANTO VR Solutions GmbH
          </p>
        </header>

        <div className="space-y-10 text-[15px] leading-relaxed text-foreground/90">
          <section id="praeambel">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              Präambel
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Diese Bedingungen regeln die Nutzung der vom Hersteller
                AVANTO VR Solutions GmbH (&ldquo;Hersteller&rdquo;)
                entwickelten Software &ldquo;ESYSYNC WEB APP&rdquo;
                (nachfolgend &ldquo;Software&rdquo;) im Rahmen der Aktion
                &ldquo;Kostenfreier TV-Stick + Freilizenz&rdquo;.
              </li>
              <li>
                (2) Zusätzlich gelten die{" "}
                <a
                  href="https://avanto-vr.com/agb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2 hover:text-accent/80"
                >
                  Allgemeinen Geschäftsbedingungen (AGB) der AVANTO VR
                  Solutions GmbH
                </a>
                .
              </li>
              <li>
                (3) Mit Registrierung und Nutzung der Freilizenz erklärt sich
                der Nutzer (&ldquo;Auftraggeber&rdquo;) mit diesen Bedingungen
                sowie den AGB einverstanden.
              </li>
              <li>
                (4) Die Bereitstellung erfolgt unentgeltlich und ohne Anspruch
                auf dauerhafte Nutzung, Verfügbarkeit oder bestimmte
                Funktionen.
              </li>
              <li>
                (5) Der Hersteller behält sich vor, kostenfrei erbrachte
                Leistungen jederzeit und ohne Angabe von Gründen einzustellen.
              </li>
              <li>
                (6) Die Nutzung der Software erfolgt auf eigenes Risiko.
              </li>
            </ol>
          </section>

          <section id="nutzungsrechte">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §1 Nutzungsrechte
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Der Auftraggeber erhält ein einfaches, nicht übertragbares
                und nicht ausschließliches Nutzungsrecht an der Software. Die
                Lizenz umfasst die Nutzung für einen Account und einen
                Bildschirm.
              </li>
              <li>
                (2) Die Nutzung dient ausschließlich Test- und
                Demonstrationszwecken. Ein produktiver Dauerbetrieb wird nicht
                gewährleistet.
              </li>
              <li>
                (3) Alle Rechte an der Software verbleiben beim Hersteller.
              </li>
              <li>
                (4) Eine Weitergabe, Unterlizenzierung oder kommerzielle
                Verwertung außerhalb der Aktion ist unzulässig.
              </li>
            </ol>
          </section>

          <section id="pflichten">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §2 Pflichten des Auftraggebers
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Der Auftraggeber sichert die Vollständigkeit und
                Richtigkeit aller im Rahmen der Registrierung übermittelten
                Daten zu.
              </li>
              <li>
                (2) Änderungen dieser Daten sind dem Hersteller unverzüglich
                mitzuteilen.
              </li>
              <li>
                (3) Unrichtige oder unvollständige Angaben berechtigen den
                Hersteller, die Freilizenz und damit verbundene Leistungen ohne
                Vorankündigung zu widerrufen.
              </li>
              <li>
                (4) Der Auftraggeber trägt die alleinige Verantwortung für die
                Inhalte (Texte, Bilder etc.), die er über die Software
                einstellt.
              </li>
              <li>
                (5) Der Auftraggeber sichert zu, dass er die erforderlichen
                Rechte an allen verwendeten Inhalten besitzt.
              </li>
              <li>
                (6) Der Auftraggeber ist verantwortlich für die Bereitstellung
                der technischen Voraussetzungen (Internetverbindung, kompatible
                Hardware).
              </li>
              <li>
                (7) Zugangsdaten sind vertraulich zu behandeln. Bei
                missbräuchlicher Nutzung, insbesondere bei Weitergabe der
                Zugangsdaten, kann der Hersteller den Zugang jederzeit und ohne
                Vorankündigung sperren.
              </li>
              <li>
                (8) Der Hersteller ist berechtigt, den Auftraggeber als
                Referenz zu nennen und dessen Logo zu Werbezwecken zu
                verwenden, solange dem nicht schriftlich widersprochen wird.
              </li>
            </ol>
          </section>

          <section id="onboarding">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §3 Onboarding und Aktivierung
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Die Inanspruchnahme der kostenfreien ESYSYNC CMS Freilizenz
                setzt die Teilnahme an einem Onboarding-Termin mit dem
                Hersteller voraus.
              </li>
              <li>
                (2) Der Onboarding-Termin ist verbindlicher Bestandteil der
                Auftragsbearbeitung und wird zwischen Auftraggeber und
                Hersteller abgestimmt.
              </li>
              <li>
                (3) Die finale Aktivierung der Freilizenz erfolgt
                ausschließlich im Rahmen des Onboardings.
              </li>
              <li>
                (4) Nimmt der Auftraggeber das Onboarding nicht innerhalb einer
                angemessenen Frist wahr, ist der Hersteller berechtigt, die
                Freilizenz und alle damit verbundenen Leistungen
                zurückzuhalten oder einzustellen.
              </li>
            </ol>
          </section>

          <section id="schnittstelle">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §4 Schnittstelle zum Makler-CRM
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Die Freilizenz enthält die Möglichkeit, über eine
                Schnittstelle Inhalte aus dem Makler-CRM-System des
                Auftraggebers zu übernehmen.
              </li>
              <li>
                (2) Diese Inhalte werden automatisch generiert und ohne
                zusätzliche Kontrolle auf Richtigkeit oder Vollständigkeit
                durch den Hersteller in die Software übernommen.
              </li>
              <li>
                (3) Der Auftraggeber trägt die alleinige Verantwortung für die
                Korrektheit, Aktualität und rechtliche Zulässigkeit der
                übermittelten Daten.
              </li>
              <li>
                (4) Der Hersteller übernimmt keine Gewährleistung für
                Funktionalität, Fehlerfreiheit oder unterbrechungsfreie
                Verfügbarkeit der Schnittstelle oder der automatischen
                Inhaltsgenerierung.
              </li>
            </ol>
          </section>

          <section id="kosten">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §5 Kosten
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Die ESYSYNC CMS Freilizenz und der TV-Stick werden im
                Rahmen dieser Aktion kostenfrei bereitgestellt.
              </li>
              <li>
                (2) Es entstehen keine regelmäßigen Zahlungsverpflichtungen.
              </li>
            </ol>
          </section>

          <section id="verfuegbarkeit">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §6 Verfügbarkeit und Support
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Die Freilizenz wird &ldquo;as is&rdquo; bereitgestellt.
              </li>
              <li>
                (2) Es besteht kein Anspruch auf bestimmte Verfügbarkeit,
                Funktionen, Weiterentwicklungen, Updates oder
                Supportleistungen.
              </li>
              <li>
                (3) Einschränkungen im Funktionsumfang im Vergleich zu
                kostenpflichtigen Lizenzen sind möglich.
              </li>
            </ol>
          </section>

          <section id="haftung">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §7 Haftung
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Der Hersteller haftet ausschließlich für Vorsatz und grobe
                Fahrlässigkeit.
              </li>
              <li>
                (2) Eine Haftung für leichte Fahrlässigkeit, insbesondere für
                mittelbare Schäden, entgangenen Gewinn oder Datenverluste, ist
                ausgeschlossen.
              </li>
              <li>
                (3) Die Haftungsbeschränkung gilt nicht bei Verletzung von
                Leben, Körper oder Gesundheit.
              </li>
            </ol>
          </section>

          <section id="datenschutz">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §8 Datenschutz
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Für die Registrierung und Nutzung der Freilizenz werden
                personenbezogene Daten erhoben und verarbeitet.
              </li>
              <li>
                (2) Details ergeben sich aus der{" "}
                <a
                  href="https://avanto-vr.com/datenschutz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2 hover:text-accent/80"
                >
                  Datenschutzerklärung
                </a>
                .
              </li>
              <li>
                (3) Der Auftraggeber kann seine Einwilligung jederzeit mit
                Wirkung für die Zukunft widerrufen.
              </li>
            </ol>
          </section>

          <section id="widerruf">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §9 Widerruf
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Mit Zustimmung zu diesen Bedingungen erklärt der
                Auftraggeber ausdrücklich, dass die Nutzung der Software
                unmittelbar nach Registrierung beginnen soll. Der Auftraggeber
                nimmt zur Kenntnis, dass er damit sein gesetzliches
                Widerrufsrecht verliert.
              </li>
            </ol>
          </section>

          <section id="schlussbestimmungen">
            <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
              §10 Schlussbestimmungen
            </h2>
            <ol className="list-none space-y-3">
              <li>
                (1) Es gelten ergänzend die{" "}
                <a
                  href="https://avanto-vr.com/agb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2 hover:text-accent/80"
                >
                  AGB der AVANTO VR Solutions GmbH
                </a>
                .
              </li>
              <li>
                (2) Es gilt das Recht der Bundesrepublik Deutschland.
              </li>
              <li>
                (3) Gerichtsstand für Kaufleute ist Bremen.
              </li>
              <li>
                (4) Sollten einzelne Bestimmungen unwirksam sein, bleibt die
                Wirksamkeit der übrigen unberührt.
              </li>
            </ol>
          </section>
        </div>
      </article>
    </div>
  );
}
