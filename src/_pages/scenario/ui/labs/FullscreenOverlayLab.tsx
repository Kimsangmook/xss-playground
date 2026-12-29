"use client";

import { useState } from "react";
import { Button, Callout, Log, useLog } from "@/shared/ui";
import styles from "./Labs.module.css";
import { useScenarioBody } from "../../model/useScenarioBody";

export const FullscreenOverlayLab = () => {
  const { lines, push, clear } = useLog();
  const [showOverlay, setShowOverlay] = useState(false);
  const { actions, log, text, scenarioPage } =
    useScenarioBody("fullscreen-overlay");

  const tryRealFullscreen = async () => {
    push(log("tryFs"));
    try {
      await document.documentElement.requestFullscreen();
      push(log("fsEntered"));
    } catch (e) {
      push(log("blocked", { message: (e as Error).message }));
    }
  };

  return (
    <>
      <h2>{scenarioPage.actions}</h2>
      <Callout>{text("callout")}</Callout>
      <div className="actions">
        <Button onClick={() => setShowOverlay(true)}>
          {actions("showOverlay")}
        </Button>
        <Button onClick={tryRealFullscreen}>{actions("tryRealFs")}</Button>
        <Button onClick={clear}>{actions("clearLog")}</Button>
      </div>
      <Log lines={lines} />

      {showOverlay && (
        <div className={styles.overlay}>
          <h2>{text("overlayTitle")}</h2>
          <p>{text("overlayBody")}</p>
          <div className={styles.overlayBox}>
            <label>
              {text("emailLabel")}
              <input value="demo@example.invalid" readOnly />
            </label>
            <label>
              {text("passwordLabel")}
              <input type="password" value="sample-only" readOnly />
            </label>
            <Button onClick={() => setShowOverlay(false)}>
              {actions("login")}
            </Button>
            <Button onClick={() => setShowOverlay(false)}>
              {actions("closePoc")}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
