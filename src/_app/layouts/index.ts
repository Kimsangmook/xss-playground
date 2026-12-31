// 공통 스타일은 어떤 부품보다 먼저 와야 한다. 불러온 순서가 곧 CSS 순서라서,
// 뒤에 오면 화면과 부품의 스타일을 덮어쓴다.
import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/navigation.css";
import "../styles/embed.css";
export { EmbedLayout, embedMetadata } from "./EmbedLayout";
export {
  generateLocaleMetadata,
  generateLocaleParams,
  LocaleLayout,
} from "./LocaleLayout";
export { metadata, RootLayout, viewport } from "./RootLayout";
