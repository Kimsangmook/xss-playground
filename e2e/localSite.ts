import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

export interface ILocalSite {
  origin: string;
  /** 내용을 올리고 주소를 돌려준다. */
  publish: (
    content: string,
    options?: { type?: string; csp?: string; reportOnly?: string }
  ) => string;
  close: () => void;
}

/** 우리 사이트와 origin이 다른, 사용자의 로컬 프로젝트 역할을 하는 서버 */
export const startLocalSite = async (): Promise<ILocalSite> => {
  const pages = new Map<
    string,
    { content: string; type: string; csp?: string; reportOnly?: string }
  >();
  const server: Server = createServer((request, response) => {
    const page = pages.get(request.url ?? "");
    if (!page) return response.writeHead(404).end();
    response.writeHead(200, {
      "Content-Type": `${page.type}; charset=utf-8`,
      ...(page.csp ? { "Content-Security-Policy": page.csp } : {}),
      ...(page.reportOnly
        ? { "Content-Security-Policy-Report-Only": page.reportOnly }
        : {}),
    });
    return response.end(page.content);
  });
  await new Promise<void>(resolve => {
    server.listen(0, "127.0.0.1", resolve);
  });
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  return {
    origin,
    publish: (content, { type = "text/html", csp, reportOnly } = {}) => {
      const path = `/${pages.size + 1}`;
      pages.set(path, { content, type, csp, reportOnly });
      return `${origin}${path}`;
    },
    close: () => server.close(),
  };
};
