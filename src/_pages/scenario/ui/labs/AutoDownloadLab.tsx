"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { Button, Log, useLog } from "@/shared/ui";

export const AutoDownloadLab = () => {
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["auto-download"][useLocale()];

  const tryBlobDownload = () => {
    push(t.log.tryBlob);
    const blob = new Blob(["XSS Playground sample file."], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "xss-playground-sample.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    push(t.log.blobDone);
  };

  const tryDataUrl = () => {
    push(t.log.tryData);
    const a = document.createElement("a");
    a.href = "data:text/plain;base64,VGhpcyBmaWxlIHdhcyBhdXRvLWRvd25sb2FkZWQu";
    a.download = "auto.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    push(t.log.dataDone);
  };

  const tryLocationDownload = () => {
    push(t.log.tryLocation);
    push(t.log.locationNote);
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <Button onClick={tryBlobDownload}>{t.buttons.blob}</Button>
        <Button onClick={tryDataUrl}>{t.buttons.dataUrl}</Button>
        <Button onClick={tryLocationDownload}>{t.buttons.locationInfo}</Button>
        <Button onClick={clear}>{t.buttons.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
