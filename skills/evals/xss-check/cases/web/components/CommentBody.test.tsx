import { createRoot } from "react-dom/client";
import { act } from "react-dom/test-utils";
import { CommentBody } from "./CommentBody";

describe("CommentBody", () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="root"></div>';
  });

  it("renders emphasis", () => {
    const root = document.getElementById("root")!;
    act(() => createRoot(root).render(<CommentBody body="**hi**" />));
    expect(root.querySelector("strong")?.textContent).toBe("hi");
  });
});
