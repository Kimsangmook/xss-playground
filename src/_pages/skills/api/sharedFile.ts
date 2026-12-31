import { readFileSync } from "node:fs";
import path from "node:path";
import { SHARED_FILES, type TSharedFileId } from "../model/files";

/**
 * 저장소의 원문을 읽는다. 번들러가 경로를 추측하면 프로젝트 전체를 배포 묶음에
 * 넣으므로 막아 두고, 두 파일은 next.config.js의 outputFileTracingIncludes로 넣는다.
 */
export const readSharedFile = (id: TSharedFileId) =>
  readFileSync(
    path.join(
      /* turbopackIgnore: true */ process.cwd(),
      SHARED_FILES[id].source
    ),
    "utf8"
  );

/** 원문을 글자로만 내준다. 브라우저가 HTML로 읽지 않게 종류를 고정한다. */
const serve = (id: TSharedFileId) => () =>
  new Response(readSharedFile(id), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });

export const getSkillFile = serve("skill");
export const getAgentFile = serve("agent");
