"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { useLocale } from "@/i18n/LocaleProvider";

const STEP_ICONS: IconName[] = ["shield", "wrench", "check"];
const ROW_ICONS: IconName[] = ["lock", "file", "globe"];
const STATUSES = [
  ["urgent", "attention", "quiet"],
  ["progress", "progress", "quiet"],
  ["done", "done", "quiet"],
];

export function ScanConsole() {
  const { t } = useLocale();
  const id = useId();
  const [active, setActive] = useState(0);
  const { preview } = t;
  const step = preview.steps[active];

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = preview.steps.length - 1;
    const tabTargets: Record<string, number> = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const next = tabTargets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="console" aria-label={preview.label} role="group">
      <div className="console__head">
        <span className="console__brand"><Icon name="terminal" size={17} />{preview.label}</span>
        <span className="example-label">{preview.example}</span>
      </div>
      <div className="console__tabs" role="tablist" aria-label={preview.example}>
        {preview.steps.map((item, index) => (
          <button
            key={index}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            <Icon name={STEP_ICONS[index]} size={15} />{item.tab}
          </button>
        ))}
      </div>
      {preview.steps.map((item, index) => (
        <div
          className="console__panel"
          key={index}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={active !== index}
          tabIndex={0}
        >
          <h2>{item.title}</h2>
          <p>{item.body}</p>
          <ul className="console__rows">
            {item.rows.map((row, rowIndex) => (
              <li key={row.label}>
                <span className="console__row-icon"><Icon name={ROW_ICONS[rowIndex]} size={16} /></span>
                <span className="console__entry"><strong>{row.label}</strong><small>{row.detail}</small></span>
                <span className={`status-pill status-pill--${STATUSES[index][rowIndex]}`}>{row.status}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="console__progress" aria-hidden="true">
        {preview.steps.map((item, index) => <span key={item.tab} className={step === item ? "is-active" : ""} />)}
      </div>
    </div>
  );
}
