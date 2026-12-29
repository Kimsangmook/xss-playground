const ENTITIES: Record<string, string> = {
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&amp;": "&",
};

const decode = (text: string) =>
  text.replace(/&(?:lt|gt|quot|#39|amp);/g, entity => ENTITIES[entity]);

interface Props {
  children: string;
}

/** 문구 안의 <code>와 <strong>만 요소로 바꾸고, 나머지는 모두 글자로 보여 준다. */
export const CodeText = ({ children }: Props) => (
  <>
    {children
      .split(/(<code>.*?<\/code>|<strong>.*?<\/strong>)/g)
      .map((part, index) => {
        const match = /^<(code|strong)>(.*)<\/\1>$/.exec(part);
        if (!match) return decode(part);
        const Tag = match[1] as "code" | "strong";
        return <Tag key={index}>{decode(match[2])}</Tag>;
      })}
  </>
);
