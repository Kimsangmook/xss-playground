"use client";

import { useRef } from "react";
import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";

export const AutoplayMediaLab = () => {
  const { lines, push, clear } = useLog();
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const t = SCENARIO_I18N["autoplay-media"][useLocale()];

  const tryAutoplayVideo = async () => {
    if (!videoRef.current) return;
    push(t.log?.tryMuted ?? "");
    videoRef.current.muted = true;
    try {
      await videoRef.current.play();
      push(t.log?.mutedStarted ?? "");
    } catch (e) {
      push(formatMessage(t.log?.failed, { message: (e as Error).message }));
    }
  };

  const tryAutoplayWithSound = async () => {
    if (!videoRef.current) return;
    push(t.log?.trySound ?? "");
    videoRef.current.muted = false;
    try {
      await videoRef.current.play();
      push(t.log?.soundStarted ?? "");
    } catch (e) {
      push(formatMessage(t.log?.blocked, { message: (e as Error).message }));
    }
  };

  const tryAudio = async () => {
    if (!audioRef.current) return;
    push(t.log?.tryAudio ?? "");
    try {
      await audioRef.current.play();
      push(t.log?.audioStarted ?? "");
    } catch (e) {
      push(formatMessage(t.log?.blocked, { message: (e as Error).message }));
    }
  };

  const tryFullscreen = async () => {
    push(t.log?.tryFullscreen ?? "");
    try {
      await document.documentElement.requestFullscreen();
      push(t.log?.fullscreenStarted ?? "");
    } catch (e) {
      push(
        formatMessage(t.log?.fullscreenBlocked, {
          message: (e as Error).message,
        })
      );
    }
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <video
        ref={videoRef}
        src="/media/sample.webm"
        controls
        playsInline
        style={{ width: 320, marginBottom: 8 }}
      />
      <audio ref={audioRef} src="/media/sample.webm" controls />
      <div className="actions">
        <button onClick={tryAutoplayVideo}>{t.buttons?.mutedVideo}</button>
        <button className="danger" onClick={tryAutoplayWithSound}>
          {t.buttons?.soundVideo}
        </button>
        <button className="danger" onClick={tryAudio}>
          {t.buttons?.audio}
        </button>
        <button className="danger" onClick={tryFullscreen}>
          {t.buttons?.fullscreen}
        </button>
        <button onClick={clear}>{t.buttons?.clearLog}</button>
      </div>
      <Log lines={lines} />
    </>
  );
};
