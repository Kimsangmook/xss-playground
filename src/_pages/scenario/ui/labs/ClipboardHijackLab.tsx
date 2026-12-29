"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Button, Card, Log, useLog } from "@/shared/ui";

export const ClipboardHijackLab = () => {
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["clipboard-hijack"][useLocale()];

  const previewCopy = () => {
    push(formatMessage(t.log.hijacked, { value: t.text.hijackValue }));
  };

  const previewWrite = () => {
    push(formatMessage(t.log.write, { value: t.text.writeValue }));
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <Card as="div">{t.text.victim}</Card>
      <div className="actions">
        <Button onClick={previewCopy}>{t.buttons.previewCopy}</Button>
        <Button onClick={previewWrite}>{t.buttons.writeText}</Button>
        <Button onClick={clear}>{t.buttons.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
