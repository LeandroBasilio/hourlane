import { Brand } from "@/components/Brand";
import LeadForm from "@/components/LeadForm";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkflowDemo } from "@/components/WorkflowDemo";
import { isLeadCaptureConfigured } from "@/lib/server/config";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const services = [
  {
    title: "Leadgenerierung & Performance-Marketing",
    stage: "Marketing",
    description:
      "Wir schärfen mit Ihnen das Angebot, bauen eine Landingpage und testen Anzeigen auf einem passenden Kanal. Ihr Vertrieb meldet zurück, welche Anfragen zu echten Gesprächen führen. Danach passen wir Anzeigen und Budget an.",
    deliverable:
      "Eine Kampagne mit Landingpage, vereinbartem Testbudget und messbarem Anfrageziel.",
  },
  {
    title: "Systemintegration & CRM-Implementierung",
    stage: "Vertrieb",
    description:
      "Wir verbinden Ihre Formulare und vorhandenen Systeme mit dem CRM. Jede Anfrage bekommt eine Herkunft, eine zuständige Person und einen nächsten Schritt. Ihr Team erprobt den Ablauf an typischen Fällen.",
    deliverable:
      "Eine eingerichtete Vertriebspipeline mit getesteter Übergabe und Einweisung für Ihr Team.",
  },
  {
    title: "Monatliche ROI-Strategie",
    stage: "Auswertung",
    description:
      "Wir führen Werbekosten, gewonnene Aufträge und deren Deckungsbeiträge zusammen. Im Monatsgespräch entscheiden wir mit Ihnen, ob Sie etwa ein Angebot schärfen, schneller nachfassen oder Budget verlagern.",
    deliverable:
      "Eine Monatsauswertung und eine priorisierte Maßnahme mit Verantwortlichem und Prüftermin.",
  },
];

const faqs = [
  {
    question: "Für welche Unternehmen eignet sich Hourlane?",
    answer:
      "Entscheidend ist Ihr Verkaufsprozess. Wenn Kunden vor dem Kauf anfragen, beraten werden oder ein Angebot erhalten, lassen sich die Schritte dazwischen erfassen und verbessern. Das kann bei einem IT-Dienstleister, einem Bildungsanbieter, im Handel, in der Industrie oder im Handwerk der Fall sein.",
  },
  {
    question: "Kann ich mit einer einzelnen Leistung starten?",
    answer:
      "Ja. Fehlt es an passenden Anfragen, schauen wir zuerst auf Angebot und Kampagne. Bleiben bestehende Anfragen liegen, beginnen wir mit der Bearbeitung im CRM. Liegen bereits belastbare Auftrags- und Kostendaten vor, können wir direkt mit der Monatsauswertung einsteigen.",
  },
  {
    question: "Können wir unser bestehendes CRM behalten?",
    answer:
      "Wir prüfen zuerst Ihre vorhandenen Funktionen, Schnittstellen und Zugriffsrechte. Je nach System nutzen wir eine direkte Anbindung oder verbinden einzelne Schritte beispielsweise mit n8n. Falls neue Software sinnvoll ist, erhalten Sie vorab eine Einschätzung zu Aufwand und Kosten.",
  },
  {
    question: "Wie setzen sich die Kosten zusammen?",
    answer:
      "Im Angebot weisen wir die Einrichtung, laufende Leistungen und benötigte Software getrennt aus. Ihr Anzeigenbudget vereinbaren Sie separat. Welche Ausgaben sinnvoll sind, hängt unter anderem von Ihrem Auftragswert, Ihrer Marge und den verfügbaren Kapazitäten ab.",
  },
  {
    question: "Wie bewerten wir den Return on Investment?",
    answer:
      "Wir vereinbaren vorab, welche Kosten einfließen und wie Abschlüsse ihren Quellen zugeordnet werden. Dann vergleichen wir die Deckungsbeiträge zugeordneter Aufträge mit den vereinbarten Kosten. Offene Angebote, fehlende Margen oder unklare Quellen bleiben als solche sichtbar. Bei langen Verkaufszyklen betrachten wir auch spätere Abschlüsse.",
  },
];

export default function Home() {
  const leadCaptureEnabled = isLeadCaptureConfigured();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section
          className={styles.hero}
          id="start"
          aria-labelledby="hero-heading"
        >
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Marketing × Vertrieb</p>
            <h1 id="hero-heading">
              Von der Anfrage <span>zum Auftrag.</span>
            </h1>
            <p className={styles.intro}>
              Hourlane hilft Unternehmen, passende Kunden zu gewinnen. Wir
              verbinden Werbekampagnen mit Ihrem CRM und zeigen, welche Anfragen
              zu wirtschaftlich interessanten Aufträgen führen.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.primary}
                href={leadCaptureEnabled ? "#kontakt" : "#leistungen"}
              >
                {leadCaptureEnabled
                  ? "Projekt besprechen"
                  : "Leistungen ansehen"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.link} href="#beispiel">
                Beispiel ausprobieren <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure className={styles.figure}>
            <figcaption className={styles.figureHeader}>
              <span>Vertriebspipeline</span>
              <small>Fiktives Beispiel</small>
            </figcaption>
            <div className={styles.plot}>
              <div className={styles.plotRow}>
                <span>Anfragen</span>
                <strong>24</strong>
                <i aria-hidden="true" />
              </div>
              <div className={styles.plotRow}>
                <span>Angebote</span>
                <strong>8</strong>
                <i aria-hidden="true" />
              </div>
              <div className={styles.plotRow}>
                <span>Aufträge</span>
                <strong>3</strong>
                <i aria-hidden="true" />
              </div>
            </div>
            <p className={styles.figureFoot}>
              Welche Anfragen haben sich gelohnt?{" "}
              <span>Dafür ergänzen wir Werbekosten und Deckungsbeiträge.</span>
            </p>
          </figure>
        </section>

        <section
          className={styles.servicesSection}
          id="leistungen"
          aria-labelledby="services-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <div>
                <p className={styles.eyebrow}>Leistungen</p>
                <h2 id="services-heading">Wo hakt es in Ihrem Vertrieb?</h2>
              </div>
              <p>
                Sie können mit einem einzelnen Bereich starten. Wir setzen dort
                an, wo Ihr Team gerade Kunden verliert oder Entscheidungen ohne
                verlässliche Zahlen treffen muss.
              </p>
            </div>
            <div className={styles.cards}>
              {services.map((service) => (
                <article className={styles.card} key={service.title}>
                  <span className={styles.stage}>{service.stage}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className={styles.result}>
                    <strong>Ihr Ergebnis</strong>
                    <p>{service.deliverable}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className={styles.demoSection}
          id="beispiel"
          aria-labelledby="demo-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <div>
                <p className={styles.eyebrow}>Interaktives Beispiel</p>
                <h2 id="demo-heading">Was wird aus einer Anfrage?</h2>
              </div>
              <p>
                Wählen Sie eine Branche. Verfolgen Sie einen möglichen Weg von
                der Anzeige bis zum Auftrag und probieren Sie aus, wie sich die
                Zahl der Abschlüsse auf die Rechnung auswirkt.
              </p>
            </div>
            <WorkflowDemo />
          </div>
        </section>

        <section
          className={styles.section}
          id="ablauf"
          aria-labelledby="process-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <div>
                <p className={styles.eyebrow}>Zusammenarbeit</p>
                <h2 id="process-heading">
                  Wir beginnen mit Ihrem letzten Auftrag.
                </h2>
              </div>
              <p>
                Wie kam der erste Kontakt zustande? Wer hat ihn übernommen? Was
                blieb nach den Kosten übrig? An einem konkreten Fall erkennen
                wir gemeinsam den sinnvollsten Einstieg.
              </p>
            </div>
            <ol className={styles.process}>
              <li>
                <h3>Vertrieb verstehen</h3>
                <p>
                  Sie zeigen uns Ihren Weg vom Erstkontakt zum Abschluss. Wir
                  klären Zielkunden, Kapazität und vorhandene Systeme.
                </p>
              </li>
              <li>
                <h3>Einen Pilot umsetzen</h3>
                <p>
                  Wir vereinbaren Umfang, Kosten und Prüfkriterien. Dann richten
                  wir die gewählte Leistung ein und testen sie mit Ihrem Team.
                </p>
              </li>
              <li>
                <h3>Ergebnis bewerten</h3>
                <p>
                  Gemeinsam prüfen wir Wirkung und Aufwand. Auf dieser Grundlage
                  entscheiden Sie über die Übergabe, weitere Tests oder eine
                  monatliche Begleitung.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className={styles.faqSection} aria-labelledby="faq-heading">
          <div className={styles.faqLayout}>
            <div>
              <p className={styles.eyebrow}>Häufige Fragen</p>
              <h2 id="faq-heading">Vor dem Start</h2>
            </div>
            <div className={styles.faqList}>
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <span aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          className={styles.contactSection}
          id="kontakt"
          aria-labelledby="contact-heading"
        >
          <div className={styles.contactLayout}>
            <div>
              <p className={styles.eyebrow}>Erstgespräch</p>
              <h2 id="contact-heading">Wo wünschen Sie sich Unterstützung?</h2>
              <p className={styles.contactIntro}>
                Erzählen Sie uns kurz, was Sie verkaufen und an welcher Stelle
                Ihnen Anfragen, Zeit oder der Überblick verloren gehen. Wir
                melden uns per E-Mail und besprechen einen möglichen ersten
                Schritt.
              </p>
            </div>
            <LeadForm enabled={leadCaptureEnabled} />
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <a
          className={styles.brandLink}
          href="#start"
          aria-label="Hourlane – nach oben"
        >
          <Brand className={styles.brand} />
        </a>
        <span>© {new Date().getFullYear()} Hourlane</span>
        <nav aria-label="Rechtliche Informationen">
          <a href="/impressum">Impressum</a>
          <a href="/datenschutz">Datenschutz</a>
        </nav>
      </footer>
    </>
  );
}
