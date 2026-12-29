import { readFileSync } from "node:fs";
import path from "node:path";
import { SHARED_FILES, type TSharedFileId } from "../model/files";

/** 빌드할 때 저장소의 원문을 읽는다. */
export const readSharedFile = (id: TSharedFileId) =>
  readFileSync(path.join(process.cwd(), SHARED_FILES[id].source), "utf8");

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
