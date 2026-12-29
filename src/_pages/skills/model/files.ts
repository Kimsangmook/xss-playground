import { SITE_URL } from "@/shared/config";

export type TSharedFileId = "skill" | "agent";

export interface ISharedFile {
  name: string;
  /** 사이트가 원문을 내주는 주소. 언어 없이 고정이다. */
  url: string;
  /** 저장소에서 원문이 있는 자리. 복사본을 두지 않고 이 파일을 읽는다. */
  source: string;
  /** Claude Code 프로젝트에서 놓는 자리 */
  installPath: string;
}

/** 내주는 파일은 이 둘뿐이다. 요청에서 온 값으로 경로를 만들지 않는다. */
export const SHARED_FILES: Record<TSharedFileId, ISharedFile> = {
  skill: {
    name: "SKILL.md",
    url: "/skills/xss-check/SKILL.md",
    source: "skills/xss-check/SKILL.md",
    installPath: ".claude/skills/xss-check/SKILL.md",
  },
  agent: {
    name: "xss-reviewer.md",
    url: "/skills/agents/xss-reviewer.md",
    source: "skills/agents/xss-reviewer.md",
    installPath: ".claude/agents/xss-reviewer.md",
  },
};

export const SHARED_FILE_IDS: TSharedFileId[] = ["skill", "agent"];

/** 프로젝트 폴더에서 실행하면 두 파일을 제자리에 받는 명령 */
export const INSTALL_COMMAND = [
  "mkdir -p .claude/skills/xss-check .claude/agents",
  ...SHARED_FILE_IDS.map(id => {
    const { url, installPath } = SHARED_FILES[id];
    return `curl -fsSL ${SITE_URL}${url} -o ${installPath}`;
  }),
].join("\n");
