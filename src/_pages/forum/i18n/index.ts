import type { Locale } from "@/shared/config";

export interface IForumI18n {
  title: string;
  summary: string;
  actions: {
    newDiscussion: string;
    joinDiscussion: string;
    bestPractices: string;
    openIssues: string;
  };
  howTitle: string;
  how: string[];
  discussionsTitle: string;
  issues: {
    loading: string;
    error: string;
    empty: string;
    /**
     * 댓글 수 라벨 패턴. {count} 자리에 숫자가 치환된다.
     * App Router 의 Server → Client 경계는 함수를 직렬화하지 못하므로
     * 객체 + 템플릿 문자열로 단/복수만 분기한다.
     */
    comments: { one: string; other: string };
  };
  guidelinesTitle: string;
  guidelines: string[];
}

export const I18N: Record<Locale, IForumI18n> = {
  ko: {
    title: "XSS 방어 포럼",
    summary:
      "XSS를 막은 경험, HTML sanitize 정책, iframe 허용 목록처럼 실제 서비스에서 겪은 문제를 함께 이야기하는 곳입니다. 글은 GitHub Issues에 저장됩니다.",
    actions: {
      newDiscussion: "새 토론 열기",
      joinDiscussion: "토론 참여하기",
      bestPractices: "모범 사례 보기",
      openIssues: "열린 이슈 보기",
    },
    howTitle: "운영 방식",
    how: [
      "GitHub 이슈 하나를 글 하나처럼 사용합니다.",
      "재현할 수 있는 코드, 출력 위치, 기대한 방어, 실제 브라우저 결과를 함께 적습니다.",
      "논의가 정리되면 best-practice 라벨을 붙이고 학습 노트나 새 시나리오로 옮깁니다.",
    ],
    discussionsTitle: "열린 토론",
    issues: {
      loading: "GitHub에서 토론 목록을 불러오는 중입니다…",
      error: "토론 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
      empty: "아직 열린 토론이 없습니다. 첫 토론을 시작해 보세요.",
      comments: { one: "댓글 {count}개", other: "댓글 {count}개" },
    },
    guidelinesTitle: "좋은 토론 글의 기준",
    guidelines: [
      "테스트 권한이 있는 서비스나 로컬 재현 환경만 다룹니다.",
      "실제 토큰, 쿠키, 개인정보, 내부 URL은 지우고 구조만 공유합니다.",
      "공격이 성공했는지보다 어떤 방어가 통하고 실패했는지를 중심으로 적습니다.",
      "해결책이 정리되면 테스트할 수 있는 코드나 시나리오로 만듭니다.",
    ],
  },
  en: {
    title: "XSS Defense Forum",
    summary:
      "Until this project has its own database and editor, GitHub Issues acts as the forum for XSS defense stories, sanitizer policies, iframe embed allowlists, and product best practices.",
    actions: {
      newDiscussion: "Start discussion",
      joinDiscussion: "Join discussion",
      bestPractices: "View best practices",
      openIssues: "Open issues",
    },
    howTitle: "How It Works",
    how: [
      "One GitHub Issue works like one forum post.",
      "Include reproducible payloads, render surfaces, expected policy, and actual browser behavior.",
      "When a thread converges, label it best-practice and turn it into a learning note or scenario.",
    ],
    discussionsTitle: "Open Discussions",
    issues: {
      loading: "Loading discussions from GitHub...",
      error: "Failed to load discussions. Please try again later.",
      empty: "No open discussions yet. Be the first to start one.",
      comments: { one: "{count} comment", other: "{count} comments" },
    },
    guidelinesTitle: "Good Discussion Standards",
    guidelines: [
      "Write only about services you own, maintain, or are authorized to test.",
      "Remove real tokens, cookies, personal data, and internal URLs before sharing.",
      "Focus on which defense policies passed or failed, not only on whether the attack worked.",
      "Turn resolved discussions into testable payloads or scenarios.",
    ],
  },
  ja: {
    title: "XSS 防御フォーラム",
    summary:
      "XSS を防いだ経験、HTML サニタイズのポリシー、iframe の許可リストなど、実際のサービスで直面した問題を話し合う場所です。投稿は GitHub Issues に保存されます。",
    actions: {
      newDiscussion: "新しい議論を始める",
      joinDiscussion: "議論に参加する",
      bestPractices: "ベストプラクティスを見る",
      openIssues: "オープン中の Issue を見る",
    },
    howTitle: "運用方法",
    how: [
      "GitHub の Issue 一つを、投稿一つとして使います。",
      "再現できるコード、出力位置、期待した防御、実際のブラウザーでの結果を書きます。",
      "議論がまとまったら best-practice ラベルを付け、学習ノートや新しいシナリオに移します。",
    ],
    discussionsTitle: "進行中の議論",
    issues: {
      loading: "GitHub から議論を読み込んでいます…",
      error:
        "議論を読み込めませんでした。しばらくしてからもう一度お試しください。",
      empty: "進行中の議論はまだありません。最初の議論を始めてみてください。",
      comments: { one: "コメント {count}件", other: "コメント {count}件" },
    },
    guidelinesTitle: "よい投稿の基準",
    guidelines: [
      "テストの権限があるサービスか、ローカルの再現環境だけを扱います。",
      "本物のトークン、Cookie、個人情報、内部 URL は削除し、構造だけを共有します。",
      "攻撃が成功したかどうかより、どの防御が有効で、どれが失敗したかを中心に書きます。",
      "解決策がまとまったら、テストできるコードやシナリオにします。",
    ],
  },
  zh: {
    title: "XSS 防护论坛",
    summary:
      "在这里讨论实际服务中遇到的问题，例如防护 XSS 的经验、HTML 净化策略和 iframe 允许列表。帖子保存在 GitHub Issues 中。",
    actions: {
      newDiscussion: "发起讨论",
      joinDiscussion: "参与讨论",
      bestPractices: "查看最佳实践",
      openIssues: "查看进行中的 Issue",
    },
    howTitle: "运作方式",
    how: [
      "一个 GitHub Issue 对应一个论坛帖子。",
      "写明可复现的代码、输出位置、预期的防护和浏览器中的实际结果。",
      "讨论有结论后，添加 best-practice 标签，并整理到学习笔记或新场景中。",
    ],
    discussionsTitle: "进行中的讨论",
    issues: {
      loading: "正在从 GitHub 加载讨论…",
      error: "加载讨论失败，请稍后重试。",
      empty: "还没有进行中的讨论，来发起第一个吧。",
      comments: { one: "{count} 条评论", other: "{count} 条评论" },
    },
    guidelinesTitle: "讨论规范",
    guidelines: [
      "仅讨论您有权测试的服务或本地复现环境。",
      "分享前请移除真实的令牌、Cookie、个人信息和内部 URL，只保留结构。",
      "重点记录哪些防护有效、哪些失效，而不仅是攻击是否成功。",
      "有了解决方案后，整理成可测试的代码或场景。",
    ],
  },
};
