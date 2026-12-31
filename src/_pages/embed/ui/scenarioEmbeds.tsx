"use client";

import { useEffect, useState } from "react";
import { buildRedirectTarget, RedirectPreview } from "@/entities/scenario";
import { Card } from "@/shared/ui";
import { EmbedShell, type IEmbedAction } from "./EmbedShell";
import { useEmbedContext } from "../model/EmbedContext";
import {
  type ExampleSlug,
  getSimulationExamples,
} from "../model/simulationExamples";

const TEXT = {
  ko: {
    showForm: "모의 로그인 화면 보기",
    submit: "예시 데이터 제출",
    reset: "초기화",
    sample: "모의 로그인 화면",
    sampleEmail: "예시 이메일",
    samplePassword: "예시 비밀번호",
    collected: "예시 로그인 데이터 수집 단계",
    redirect: "내부 리다이렉트 단계",
    overlay: "모의 로그인 화면 표시 단계",
    copy: "복사 가로채기 미리보기",
    write: "클립보드 쓰기 미리보기",
    original: "원래 예시 값",
    replaced: "바뀐 예시 값",
    countdown: "모의 카운트다운 시작",
    remaining: "남은 시간",
    location: "최상위 창 URL 변경",
    topLink: "target=_top 링크 열기",
    popup: "팝업 미리보기",
    postMessage: "메시지 전송 미리보기",
    demoParent: "가상 부모 창",
    originalSample: "원래 텍스트",
    copySample: "복사 가로채기 예시 값",
    writeSample: "직접 쓰기 예시 값",
  },
  en: {
    showForm: "Show simulated sign-in",
    submit: "Submit sample data",
    reset: "Reset",
    sample: "Simulated sign-in",
    sampleEmail: "Sample email",
    samplePassword: "Sample password",
    collected: "Sample sign-in data collection",
    redirect: "Internal redirect stage",
    overlay: "Simulated sign-in overlay",
    copy: "Preview intercepted copy",
    write: "Preview clipboard write",
    original: "Original sample",
    replaced: "Replacement sample",
    countdown: "Start simulated countdown",
    remaining: "Time remaining",
    location: "Change top location",
    topLink: "Follow target=_top link",
    popup: "Preview pop-up",
    postMessage: "Preview postMessage",
    demoParent: "simulated parent window",
    originalSample: "Original text",
    copySample: "Intercepted copy sample",
    writeSample: "Direct write sample",
  },
  ja: {
    showForm: "ダミーのログイン画面を表示",
    submit: "サンプルデータを送信",
    reset: "リセット",
    sample: "ダミーのログイン画面",
    sampleEmail: "サンプルのメールアドレス",
    samplePassword: "サンプルのパスワード",
    collected: "サンプルのログイン情報を収集する段階",
    redirect: "内部リダイレクトの段階",
    overlay: "ダミーのログイン画面を表示する段階",
    copy: "コピー内容のすり替えをプレビュー",
    write: "クリップボードへの書き込みをプレビュー",
    original: "元のサンプル値",
    replaced: "置き換え後のサンプル値",
    countdown: "カウントダウン（デモ）を開始",
    remaining: "残り時間",
    location: "最上位の URL を変更",
    topLink: "target=_top のリンクを開く",
    popup: "ポップアップ表示をプレビュー",
    postMessage: "メッセージ送信をプレビュー",
    demoParent: "ダミーの親ウィンドウ",
    originalSample: "元のテキスト",
    copySample: "コピーすり替えのサンプル値",
    writeSample: "直接書き込みのサンプル値",
  },
  zh: {
    showForm: "显示模拟登录页",
    submit: "提交示例数据",
    reset: "重置",
    sample: "模拟登录页",
    sampleEmail: "示例邮箱",
    samplePassword: "示例密码",
    collected: "收集示例登录数据阶段",
    redirect: "站内跳转阶段",
    overlay: "模拟登录遮罩阶段",
    copy: "预览复制劫持",
    write: "预览剪贴板写入",
    original: "原始示例值",
    replaced: "替换后的示例值",
    countdown: "开始模拟倒计时",
    remaining: "剩余时间",
    location: "修改顶层窗口 URL",
    topLink: "打开 target=_top 链接",
    popup: "预览打开弹窗",
    postMessage: "预览发送消息",
    demoParent: "模拟父窗口",
    originalSample: "原始文本",
    copySample: "复制劫持示例值",
    writeSample: "直接写入示例值",
  },
} as const;

const SAMPLE_EMAIL = "learner@example.invalid";

const RedirectScenario = ({
  source,
  title,
  routes,
  surface,
}: {
  source: string;
  title: string;
  routes: { label: string; api: string }[];
  surface?: string;
}) => {
  const { locale } = useEmbedContext();
  const [showTarget, setShowTarget] = useState(false);
  const target = buildRedirectTarget("", locale, source, { surface });
  const actions: IEmbedAction[] = routes.map(({ label, api }) => ({
    label,
    run: push => {
      push(`${api} → ${target}`);
      setShowTarget(true);
    },
  }));
  return (
    <EmbedShell title={title} actions={actions}>
      {showTarget && <RedirectPreview locale={locale} target={target} />}
    </EmbedShell>
  );
};

const TopRedirect = () => {
  const { locale } = useEmbedContext();
  const t = TEXT[locale];
  return (
    <RedirectScenario
      source="top-redirect"
      title="Top-level navigation"
      routes={[
        { label: t.location, api: "top.location" },
        { label: t.topLink, api: "target=_top" },
      ]}
    />
  );
};

const PopupSpam = () => {
  const { locale } = useEmbedContext();
  return (
    <RedirectScenario
      source="popup-spam"
      title="Pop-up navigation"
      routes={[{ label: TEXT[locale].popup, api: "window.open" }]}
      surface="popup"
    />
  );
};

const DelayedAttack = () => {
  const { locale } = useEmbedContext();
  const t = TEXT[locale];
  const [remaining, setRemaining] = useState<number | null>(null);
  const target = buildRedirectTarget("", locale, "delayed-attack");

  useEffect(() => {
    if (remaining === null || remaining === 0) return;
    const timer = window.setTimeout(() => setRemaining(remaining - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [remaining]);

  return (
    <EmbedShell
      title="Delayed action"
      actions={[
        {
          label: t.countdown,
          run: push => {
            const params = new URLSearchParams(window.location.search);
            const seconds = Number(params.get("delay") ?? 5);
            const delay = Number.isFinite(seconds)
              ? Math.max(0, Math.min(120, Math.trunc(seconds)))
              : 5;
            setRemaining(delay);
            push(`${t.countdown} · ${delay}s → ${target}`);
          },
        },
        {
          label: t.postMessage,
          run: push => {
            setRemaining(null);
            push(`postMessage → ${t.demoParent}: {"type":"DEMO_EVENT"}`);
          },
        },
      ]}
    >
      {remaining !== null &&
        (remaining === 0 ? (
          <RedirectPreview locale={locale} target={target} />
        ) : (
          <p role="status">
            {t.remaining} {remaining}s
          </p>
        ))}
    </EmbedShell>
  );
};

const SignInPreview = ({ kind }: { kind: "form" | "overlay" | "chain" }) => {
  const { locale } = useEmbedContext();
  const t = TEXT[locale];
  const [step, setStep] = useState<"idle" | "preview" | "done">("idle");
  const target = buildRedirectTarget("", locale, "chained-attack");
  const actions: IEmbedAction[] = [
    {
      label: t.showForm,
      run: push => {
        setStep("preview");
        push(t.overlay);
      },
    },
    {
      label: t.reset,
      run: () => setStep("idle"),
    },
  ];
  if (step === "preview" && kind !== "overlay") {
    actions.splice(1, 0, {
      label: t.submit,
      run: push => {
        push(`${t.collected} → ${SAMPLE_EMAIL}`);
        if (kind === "chain") push(`${t.redirect} → ${target}`);
        setStep("done");
      },
    });
  }

  return (
    <EmbedShell title={t.sample} actions={actions}>
      {step === "preview" && (
        <Card compact>
          <strong>{t.sample}</strong>
          <div className="kv">
            <div className="k">{t.sampleEmail}</div>
            <code>{SAMPLE_EMAIL}</code>
            <div className="k">{t.samplePassword}</div>
            <code>••••••••</code>
          </div>
        </Card>
      )}
      {step === "done" && kind === "chain" && (
        <RedirectPreview locale={locale} target={target} />
      )}
    </EmbedShell>
  );
};

const PhishingForm = () => <SignInPreview kind="form" />;
const FullscreenOverlay = () => <SignInPreview kind="overlay" />;
const ChainedAttack = () => <SignInPreview kind="chain" />;

const ClipboardHijack = () => {
  const { locale } = useEmbedContext();
  const t = TEXT[locale];
  const [replacement, setReplacement] = useState<string | null>(null);
  return (
    <EmbedShell
      title="Clipboard interception"
      actions={[
        {
          label: t.copy,
          run: push => {
            setReplacement(t.copySample);
            push(`copy → ${t.copySample}`);
          },
        },
        {
          label: t.write,
          run: push => {
            setReplacement(t.writeSample);
            push(`clipboard.writeText → ${t.writeSample}`);
          },
        },
      ]}
    >
      <div className="kv">
        <div className="k">{t.original}</div>
        <code>{t.originalSample}</code>
        <div className="k">{t.replaced}</div>
        <code>{replacement ?? "—"}</code>
      </div>
    </EmbedShell>
  );
};

const logScenario = (slug: ExampleSlug) =>
  function LogScenario() {
    const { locale } = useEmbedContext();
    const examples = getSimulationExamples(slug, locale);
    return (
      <EmbedShell
        title={slug}
        actions={Object.entries(examples).map(([label, example]) => ({
          label,
          run: push => push(example),
        }))}
      />
    );
  };

export const SCENARIO_EMBEDS: Record<string, React.FC> = {
  "top-redirect": TopRedirect,
  "post-message": logScenario("post-message"),
  "phishing-form": PhishingForm,
  "auto-download": logScenario("auto-download"),
  "popup-spam": PopupSpam,
  "autoplay-media": logScenario("autoplay-media"),
  "notification-permission": logScenario("notification-permission"),
  "clipboard-hijack": ClipboardHijack,
  "fullscreen-overlay": FullscreenOverlay,
  "history-pollution": logScenario("history-pollution"),
  "sop-probe": logScenario("sop-probe"),
  "form-auto-submit": logScenario("form-auto-submit"),
  "beacon-exfil": logScenario("beacon-exfil"),
  "csrf-image": logScenario("csrf-image"),
  "token-exfil": logScenario("token-exfil"),
  "parent-message-listener-probe": logScenario("parent-message-listener-probe"),
  "delayed-attack": DelayedAttack,
  "chained-attack": ChainedAttack,
};
