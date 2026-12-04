"use client";

import { useRef, useState } from "react";
import styles from "./WorkflowDemo.module.css";

const examples = [
  {
    sector: "IT-Dienstleistung",
    audience: "IT-Verantwortliche im Mittelstand",
    search: "IT-Sicherheitsaudit für Unternehmen",
    headline: "Wie sicher ist Ihr Firmennetz?",
    offer: "IT-Sicherheitsaudit",
    request:
      "Wir möchten unsere drei Standorte vor der nächsten Prüfung auf Schwachstellen untersuchen lassen.",
    owner: "IT-Beratung",
    nextAction: "Umfang und Prüftermin für die drei Standorte klären.",
  },
  {
    sector: "Weiterbildung",
    audience: "Personalverantwortliche mit internen Teams",
    search: "Inhouse-Schulung für Führungskräfte",
    headline: "Ein Führungstraining für Ihr eigenes Team",
    offer: "Inhouse-Führungstraining",
    request:
      "Sechs neue Teamleitungen sollen im Herbst gemeinsam ein Führungstraining besuchen.",
    owner: "Seminarberatung",
    nextAction: "Lernziele, Ort und Termine für die Gruppe abstimmen.",
  },
  {
    sector: "Technischer Service",
    audience: "Betriebsleitungen mit mehreren Betriebsstätten",
    search: "Gewerbliche Toranlagen warten lassen",
    headline: "Wartung für Ihre gewerblichen Toranlagen",
    offer: "Wartungsvertrag für Toranlagen",
    request:
      "Für zwei Lagerhallen suchen wir einen Wartungspartner. Der erste Termin soll im Sommer stattfinden.",
    owner: "Servicevertrieb",
    nextAction: "Anzahl und Bauart der Tore für ein Angebot erfassen.",
  },
];

const stages = [
  {
    tab: "Kampagne",
    heading: "Welches Angebot bringt die Anfrage?",
    description:
      "Eine Suchanzeige greift einen konkreten Bedarf auf. Auf der passenden Angebotsseite beschreibt die interessierte Person ihr Vorhaben. Die Anfrage erhält die Kampagne als Herkunft.",
  },
  {
    tab: "CRM",
    heading: "Wer übernimmt den nächsten Schritt?",
    description:
      "Die Formularangaben fließen ins CRM. Das zuständige Team klärt den Bedarf und hält fest, ob aus dem Gespräch ein Angebot und später ein Auftrag wird.",
  },
  {
    tab: "Monatsauswertung",
    heading: "Was bleibt nach den Akquisekosten?",
    description:
      "Im Monatsgespräch betrachten wir die Abschlüsse einer Kampagne gemeinsam mit ihren Kosten. Ändern Sie die Zahl der gewonnenen Aufträge, um ihren Einfluss zu sehen.",
  },
];

const acquisitionCost = 1600;
const contributionPerOrder = 800;
const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function WorkflowDemo() {
  const [sector, setSector] = useState(examples[0].sector);
  const [activeStage, setActiveStage] = useState(0);
  const [orderCount, setOrderCount] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const example =
    examples.find((item) => item.sector === sector) ?? examples[0];
  const netContribution = orderCount * contributionPerOrder - acquisitionCost;
  const roi = (netContribution / acquisitionCost) * 100;
  const roiText = `${roi > 0 ? "+" : ""}${roi} %`;

  function selectStage(index: number, focus = false) {
    setActiveStage(index);
    if (focus) tabs.current[index]?.focus();
  }

  return (
    <div className={styles.demo}>
      <div className={styles.toolbar}>
        <label className={styles.sectorLabel} htmlFor="workflow-sector">
          Branchenbeispiel
          <select
            id="workflow-sector"
            value={sector}
            onChange={(event) => {
              setSector(event.target.value);
              setOrderCount(2);
            }}
          >
            {examples.map((item) => (
              <option key={item.sector}>{item.sector}</option>
            ))}
          </select>
        </label>
        <span className={styles.context}>Fiktive Anfragen und Rechenwerte</span>
      </div>

      <div
        className={styles.tabs}
        role="tablist"
        aria-label="Weg von der Kampagne zur Auswertung"
      >
        {stages.map((stage, index) => (
          <button
            key={stage.tab}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            id={`workflow-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeStage === index}
            aria-controls={`workflow-panel-${index}`}
            tabIndex={activeStage === index ? 0 : -1}
            onClick={() => selectStage(index)}
            onKeyDown={(event) => {
              let next: number;
              switch (event.key) {
                case "ArrowRight":
                  next = (index + 1) % stages.length;
                  break;
                case "ArrowLeft":
                  next = (index + stages.length - 1) % stages.length;
                  break;
                case "Home":
                  next = 0;
                  break;
                case "End":
                  next = stages.length - 1;
                  break;
                default:
                  return;
              }
              event.preventDefault();
              selectStage(next, true);
            }}
          >
            {stage.tab}
          </button>
        ))}
      </div>
      {stages.map((stage, index) => (
        <div
          key={stage.tab}
          className={styles.panel}
          id={`workflow-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`workflow-tab-${index}`}
          hidden={activeStage !== index}
          tabIndex={0}
        >
          <div className={styles.explanation}>
            <h3>{stage.heading}</h3>
            <p>{stage.description}</p>
            <button
              className={styles.next}
              type="button"
              onClick={() => selectStage((index + 1) % stages.length, true)}
            >
              {
                ["Anfrage im CRM ansehen", "Monat auswerten", "Zur Kampagne"][
                  index
                ]
              }
              <span aria-hidden="true">{index === 2 ? "↺" : "→"}</span>
            </button>
          </div>
          <div className={styles.preview}>
            {index === 0 && (
              <>
                <div className={styles.cardHeader}>
                  Suchanzeige <span>{example.sector}</span>
                </div>
                <p className={styles.caption}>Suchbegriff</p>
                <p className={styles.query}>„{example.search}“</p>
                <div className={styles.ad}>
                  <p className={styles.caption}>Anzeigentitel</p>
                  <h4>{example.headline}</h4>
                </div>
                <dl className={styles.details}>
                  <div>
                    <dt>Zielgruppe</dt>
                    <dd>{example.audience}</dd>
                  </div>
                  <div>
                    <dt>Angebotsseite</dt>
                    <dd>{example.offer}</dd>
                  </div>
                </dl>
              </>
            )}
            {index === 1 && (
              <>
                <div className={styles.cardHeader}>
                  CRM-Eintrag <span>Erstkontakt offen</span>
                </div>
                <h4>{example.offer}</h4>
                <blockquote className={styles.request}>
                  „{example.request}“
                </blockquote>
                <dl className={styles.details}>
                  <div>
                    <dt>Quelle</dt>
                    <dd>Suchanzeige für {example.offer}</dd>
                  </div>
                  <div>
                    <dt>Zuständig</dt>
                    <dd>{example.owner}</dd>
                  </div>
                  <div>
                    <dt>Aufgabe</dt>
                    <dd>{example.nextAction}</dd>
                  </div>
                </dl>
              </>
            )}
            {index === 2 && (
              <>
                <div className={styles.cardHeader}>
                  Monatsrechnung <span>{example.offer}</span>
                </div>
                <dl className={styles.details}>
                  <div>
                    <dt>Anzeigen und Betreuung</dt>
                    <dd>{euro.format(acquisitionCost)}</dd>
                  </div>
                  <div>
                    <dt>Deckungsbeitrag je Auftrag¹</dt>
                    <dd>{euro.format(contributionPerOrder)}</dd>
                  </div>
                </dl>
                <label className={styles.orderLabel} htmlFor="workflow-orders">
                  Gewonnene Aufträge
                  <select
                    id="workflow-orders"
                    value={orderCount}
                    onChange={(event) =>
                      setOrderCount(Number(event.target.value))
                    }
                  >
                    {[0, 1, 2, 3, 4].map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                </label>
                <div className={styles.result} role="status" aria-atomic="true">
                  <div>
                    <span>Kampagnen-ROI</span>
                    <strong>{roiText}</strong>
                  </div>
                  <p>
                    {orderCount} × {euro.format(contributionPerOrder)} −{" "}
                    {euro.format(acquisitionCost)}
                    {" = "}
                    {euro.format(netContribution)} nach Akquisekosten.
                  </p>
                  <p>
                    {roi < 0 &&
                      "Im Monatsgespräch prüfen wir, an welcher Stelle Interessierte abspringen."}
                    {roi === 0 &&
                      "Die Kampagne deckt im Beispiel ihre Kosten. Wir prüfen, welche Anfragen zu Angeboten wurden."}
                    {roi > 0 &&
                      "Vor einer Budgeterhöhung prüfen wir, ob sich das Ergebnis über weitere Monate bestätigt."}
                  </p>
                </div>
                <p className={styles.note}>
                  ¹ Erlös abzüglich variabler Leistungskosten, vor
                  Akquisekosten. Der ROI setzt das Ergebnis nach Akquisekosten
                  ins Verhältnis zu diesen Kosten.
                </p>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
