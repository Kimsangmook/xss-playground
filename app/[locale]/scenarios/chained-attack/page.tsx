"use client";

import { useEffect, useRef, useState } from "react";
import { Log, useLog } from "@/app/Log";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { RedirectPreview } from "@/app/embed/[slug]/RedirectPreview";
import { buildRedirectTarget } from "@/lib/redirectTarget";
import { findScenario } from "@/lib/scenarios";
import { useScenarioBody } from "../useScenarioBody";

type Step = "idle" | "overlay" | "captured" | "redirected";

const SAMPLE_EMAIL = "learner@example.invalid";
const REDIRECT_DELAY = 1500;

const ChainedAttackPage = () => {
  const scenario = findScenario("chained-attack")!;
  const { lines, push, clear } = useLog();
  const [step, setStep] = useState<Step>("idle");
  const timer = useRef<number | undefined>();
  const { locale, actions, log, text, explanation, scenarioPage } =
    useScenarioBody("chained-attack");
  const target = buildRedirectTarget("", locale, "chained-attack");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = () => {
    push(log("step1"));
    setStep("overlay");
  };

  const submitSample = () => {
    push(log("step2", { email: SAMPLE_EMAIL }));
    push(log("step2Notice"));
    setStep("captured");
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      push(log("step3"));
      setStep("redirected");
    }, REDIRECT_DELAY);
  };

  const reset = () => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
    setStep("idle");
    clear();
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="chained-attack" />

      <h2>{scenarioPage.actions}</h2>
      <div className="actions">
        <button onClick={start} disabled={step !== "idle"}>
          {actions("start")}
        </button>
        <button onClick={reset}>{actions("reset")}</button>
      </div>

      {step === "overlay" && (
        <section className="card">
          <strong>{text("overlayTitle")}</strong>
          <p>{text("overlayBody")}</p>
          <div className="kv">
            <div className="k">{text("emailLabel")}</div>
            <code>{SAMPLE_EMAIL}</code>
            <div className="k">{text("passwordLabel")}</div>
            <code>••••••••</code>
          </div>
          <button onClick={submitSample}>{actions("login")}</button>
        </section>
      )}
      {step === "captured" && <p role="status">{text("pending")}</p>}
      {step === "redirected" && (
        <RedirectPreview locale={locale} target={target} />
      )}
      <Log lines={lines} />

      <h2>{scenarioPage.explanation}</h2>
      <ul>
        {explanation.map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>
    </>
  );
};

export default ChainedAttackPage;
