import { HELP_HTML, type HelpTopic } from "../lib/helpContent";

interface Props {
  topic: HelpTopic;
}

export const HelpPanel = ({ topic }: Props) => (
  <aside
    className="help"
    dangerouslySetInnerHTML={{ __html: HELP_HTML[topic] }}
  />
);
