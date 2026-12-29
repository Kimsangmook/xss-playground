"use client";

import { Button, Callout, Log, useLog } from "@/shared/ui";
import styles from "./Labs.module.css";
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
      <Callout tone="danger">{text("callout")}</Callout>

      <h2>{text("formHeading")}</h2>
      <form
        className={styles.signIn}
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <label className={styles.field}>
          {text("emailLabel")}
          <input type="email" value="demo@example.invalid" readOnly />
        </label>
        <label className={styles.field}>
          {text("passwordLabel")}
          <input type="password" value="sample-only" readOnly />
        </label>
        <Button type="submit">{actions("submit")}</Button>
      </form>

      <h2>{text("logsHeading")}</h2>
      <div className="actions">
        <Button onClick={clear}>{actions("clearLog")}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
