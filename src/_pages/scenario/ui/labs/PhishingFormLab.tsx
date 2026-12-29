"use client";

import { Log, useLog } from "@/shared/ui";
import { useScenarioBody } from "../../model/useScenarioBody";

export const PhishingFormLab = () => {
  const { lines, push, clear } = useLog();
  const { actions, log, text } = useScenarioBody("phishing-form");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    push(
      log("captured", { email: "demo@example.invalid", password: "••••••••" })
    );
    push(log("notice"));
  };

  return (
    <>
      <div className="callout danger">{text("callout")}</div>

      <h2>{text("formHeading")}</h2>
      <form
        onSubmit={handleSubmit}
        className="card"
        style={{ maxWidth: 360 }}
        autoComplete="off"
      >
        <div style={{ marginBottom: 8 }}>
          <div
            style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 4 }}
          >
            {text("emailLabel")}
          </div>
          <input type="email" value="demo@example.invalid" readOnly />
        </div>
        <div style={{ marginBottom: 12 }}>
          <div
            style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 4 }}
          >
            {text("passwordLabel")}
          </div>
          <input type="password" value="sample-only" readOnly />
        </div>
        <button className="danger" type="submit">
          {actions("submit")}
        </button>
      </form>

      <h2>{text("logsHeading")}</h2>
      <div className="actions">
        <button onClick={clear}>{actions("clearLog")}</button>
      </div>
      <Log lines={lines} />
    </>
  );
};
