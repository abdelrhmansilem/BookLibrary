import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useI18n } from "../context/I18nContext";
import { markdownTitle, renderMarkdown } from "../utils/markdown";
import overview from "../docs/01-overview.md?raw";
import architecture from "../docs/02-architecture.md?raw";
import routing from "../docs/03-routing.md?raw";
import state from "../docs/04-state-and-context.md?raw";
import dataLayer from "../docs/05-data-layer.md?raw";
import styling from "../docs/06-styling-and-theming.md?raw";
import i18n from "../docs/07-i18n.md?raw";
import deployment from "../docs/08-deployment.md?raw";
import overviewEn from "../docs/en/01-overview.md?raw";
import architectureEn from "../docs/en/02-architecture.md?raw";
import routingEn from "../docs/en/03-routing.md?raw";
import stateEn from "../docs/en/04-state-and-context.md?raw";
import dataLayerEn from "../docs/en/05-data-layer.md?raw";
import stylingEn from "../docs/en/06-styling-and-theming.md?raw";
import i18nEn from "../docs/en/07-i18n.md?raw";
import deploymentEn from "../docs/en/08-deployment.md?raw";
import styles from "./DocsPage.module.css";

const DOCS = [
  { id: "overview", ar: overview, en: overviewEn },
  { id: "architecture", ar: architecture, en: architectureEn },
  { id: "routing", ar: routing, en: routingEn },
  { id: "state", ar: state, en: stateEn },
  { id: "data-layer", ar: dataLayer, en: dataLayerEn },
  { id: "styling", ar: styling, en: stylingEn },
  { id: "i18n", ar: i18n, en: i18nEn },
  { id: "deployment", ar: deployment, en: deploymentEn },
];

export default function DocsPage() {
  const { t, lang } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeId = searchParams.get("doc") ?? DOCS[0].id;
  const active = DOCS.find((doc) => doc.id === activeId) ?? DOCS[0];

  // Rendering markdown returns React elements, so we memoise it per selected file and language.
  const activeContent = active[lang] ?? active.en;
  const content = useMemo(() => renderMarkdown(activeContent), [activeContent]);

  return (
    <div className="section">
      <header className={styles.header}>
        <h1 className={styles.title}>{t("docs.title")}</h1>
        <p className={styles.subtitle}>{t("docs.subtitle")}</p>
      </header>

      <div className={styles.layout}>
        <nav className={styles.sidebar} aria-label={t("docs.contents")}>
          <p className={styles.sidebarTitle}>{t("docs.contents")}</p>
          <ul className={styles.list}>
            {DOCS.map((doc) => (
              <li key={doc.id}>
                <button
                  type="button"
                  className={doc.id === active.id ? `${styles.item} ${styles.itemActive}` : styles.item}
                  onClick={() => setSearchParams({ doc: doc.id }, { replace: true })}
                  aria-current={doc.id === active.id ? "page" : undefined}
                >
                  {markdownTitle(doc[lang] ?? doc.en, doc.id)}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <article className={styles.article}>{content}</article>
      </div>
    </div>
  );
}
