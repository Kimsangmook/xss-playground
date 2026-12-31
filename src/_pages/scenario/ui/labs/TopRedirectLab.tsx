"use client";

import { useEffect, useRef } from "react";
import { buildRedirectTarget } from "@/entities/scenario";
import { Button, Log, useLog } from "@/shared/ui";
import { useScenarioBody } from "../../model/useScenarioBody";

export const TopRedirectLab = () => {
  const { lines, push, clear } = useLog();
  const autoFireSec = 5;
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const { locale, actions, log, scenarioPage } =
    useScenarioBody("top-redirect");
  const target = buildRedirectTarget(
    typeof window === "undefined" ? "" : window.location.origin,
    locale,
    "top-redirect"
  );

  const tryTopLocation = () => {
    push(
      log("checkTop", { value: window.top === window.self ? "true" : "false" })
    );
    push(log("tryTopLog", { target }));
    try {
      window.top!.location.href = target;
      push(log("successNav"));
    } catch (e) {
      push(log("blocked", { message: (e as Error).message }));
    }
  };

  const tryTopLocationAssign = () => {
    push(log("tryAssignLog", { target }));
    try {
      window.top!.location.assign(target);
      push(log("successPlain"));
    } catch (e) {
      push(log("blocked", { message: (e as Error).message }));
    }
  };

  const tryAnchorTargetTop = () => {
    push(log("tryAnchorLog", { target }));
    const a = document.createElement("a");
    a.href = target;
    a.target = "_top";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    push(log("anchorCalled"));
  };

  const tryMetaRefresh = () => {
    push(log("tryMetaLog"));
    const meta = document.createElement("meta");
    meta.setAttribute("http-equiv", "refresh");
    meta.setAttribute("content", `0;url=${target}`);
    document.head.appendChild(meta);
    push(log("metaInserted"));
  };

  const scheduleAuto = () => {
    push(log("autoScheduled", { n: autoFireSec }));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(tryTopLocation, autoFireSec * 1000);
  };

  return (
    <>
      <h2>{scenarioPage.actions}</h2>
      <div className="actions">
        <Button onClick={tryTopLocation}>{actions("tryTop")}</Button>
        <Button onClick={tryTopLocationAssign}>{actions("tryAssign")}</Button>
        <Button onClick={tryAnchorTargetTop}>{actions("tryAnchor")}</Button>
        <Button onClick={tryMetaRefresh}>{actions("tryMetaRefresh")}</Button>
        <Button onClick={scheduleAuto}>
          {actions("scheduleAuto").replace("{n}", String(autoFireSec))}
        </Button>
        <Button onClick={clear}>{actions("clearLog")}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
