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
  /** 토론 목록 아래에 한 번만 보여 주는 안내. how와 guidelines를 이어 붙인다. */
  beforeWritingTitle: string;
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
    beforeWritingTitle: "글 작성 전에",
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
      "A place to talk through XSS problems from real products: defenses that held, sanitizer policies, iframe embed allowlists. Posts live in GitHub Issues.",
    actions: {
      newDiscussion: "Start a discussion",
      joinDiscussion: "Join the discussion",
      bestPractices: "View best practices",
      openIssues: "View open issues",
    },
    beforeWritingTitle: "Before you post",
    how: [
      "One GitHub Issue works like one forum post.",
      "Include a reproducible payload, the output context, the defense you expected to hold, and what the browser actually did.",
      "Once a thread reaches a conclusion, we label it best-practice and turn it into a learning note or a new scenario.",
    ],
    discussionsTitle: "Open discussions",
    issues: {
      loading: "Loading discussions from GitHub...",
      error: "Couldn’t load discussions. Try again in a moment.",
      empty: "No open discussions yet. Be the first to start one.",
      comments: { one: "{count} comment", other: "{count} comments" },
    },
    guidelines: [
      "Only post about services you’re authorized to test or local repro environments.",
      "Remove real tokens, cookies, personal data, and internal URLs before sharing.",
      "Focus on which defenses held and which failed, not just whether the attack worked.",
      "Once there’s a fix, turn it into testable code or a scenario.",
    ],
  },
  ja: {
    title: "XSS 対策フォーラム",
    summary:
      "XSS 対策の経験、HTML サニタイズのポリシー、iframe の許可リストなど、実サービスで直面した問題を議論する場です。投稿は GitHub Issues に保存されます。",
    actions: {
      newDiscussion: "新しい議論を始める",
      joinDiscussion: "議論に参加する",
      bestPractices: "ベストプラクティスを見る",
      openIssues: "オープンな Issue を見る",
    },
    beforeWritingTitle: "投稿する前に",
    how: [
      "GitHub の Issue 1 件を、1 つの投稿として扱います。",
      "再現できるコード、出力箇所、期待した対策、実際のブラウザでの結果を書いてください。",
      "議論がまとまったら best-practice ラベルを付け、学習ノートや新しいシナリオに反映します。",
    ],
    discussionsTitle: "進行中の議論",
    issues: {
      loading: "GitHub から議論を読み込んでいます…",
      error:
        "議論を読み込めませんでした。しばらくしてからもう一度お試しください。",
      empty: "進行中の議論はまだありません。最初の議論を始めてみてください。",
      comments: { one: "コメント {count}件", other: "コメント {count}件" },
    },
    guidelines: [
      "テスト権限のあるサービスか、ローカルの再現環境だけを扱います。",
      "実際のトークン、Cookie、個人情報、内部 URL は削除し、構造だけを共有してください。",
      "攻撃が成功したかどうかより、どの対策が有効で、どれが効かなかったかを中心に書きます。",
      "解決策がまとまったら、テストできるコードやシナリオにまとめます。",
    ],
  },
  zh: {
    title: "XSS 防御论坛",
    summary:
      "在这里讨论真实业务中遇到的问题，例如 XSS 防御经验、HTML 净化策略和 iframe 白名单。帖子保存在 GitHub Issues 中。",
    actions: {
      newDiscussion: "发起讨论",
      joinDiscussion: "参与讨论",
      bestPractices: "查看最佳实践",
      openIssues: "查看未关闭的 Issue",
    },
    beforeWritingTitle: "发帖之前",
    how: [
      "一个 GitHub Issue 对应一个论坛帖子。",
      "写明可复现的代码、输出位置、预期的防御效果和浏览器中的实际结果。",
      "讨论有结论后，会打上 best-practice 标签，并整理进学习笔记或新场景。",
    ],
    discussionsTitle: "进行中的讨论",
    issues: {
      loading: "正在从 GitHub 加载讨论…",
      error: "加载讨论失败，请稍后重试。",
      empty: "还没有进行中的讨论，来发起第一个吧。",
      comments: { one: "{count} 条评论", other: "{count} 条评论" },
    },
    guidelines: [
      "仅讨论你有权测试的服务或本地复现环境。",
      "分享前请去掉真实的 token、Cookie、个人信息和内部 URL，只保留结构。",
      "重点写哪些防御有效、哪些失效，而不只是攻击是否成功。",
      "有了解决方案后，整理成可测试的代码或场景。",
    ],
  },
};
