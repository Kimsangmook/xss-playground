import { useEffect, useRef } from "react";
import { type Block, type ListBlock, renderBlock, renderList } from "../lib/blocks";
import { linkUrls, wrapTables } from "../lib/enhance";
import { renderChangelog } from "../lib/render";

interface Props {
  intro: string;
  blocks: Block[];
  lists: ListBlock[];
}

export const Announcement = ({ intro, blocks, lists }: Props) => {
  const introRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!introRef.current) return;
    linkUrls(introRef.current);
    wrapTables(introRef.current);
  }, [intro]);

  useEffect(() => {
    blocksRef.current?.replaceChildren(
      ...blocks.map(renderBlock),
      ...lists.map(renderList)
    );
  }, [blocks, lists]);

  return (
    <section>
      <div
        ref={introRef}
        dangerouslySetInnerHTML={{ __html: renderChangelog(intro) }}
      />
      <div ref={blocksRef} />
    </section>
  );
};
