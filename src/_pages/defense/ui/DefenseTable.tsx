import { CodeText } from "@/shared/ui";
import styles from "./Defense.module.css";

interface Props {
  headers: readonly string[];
  /** 한 줄의 칸들. 첫 칸이 그 줄의 제목이다. */
  rows: readonly (readonly string[])[];
}

/** 좁은 화면에서는 가로로 스크롤되는 표. 칸 안의 <code>만 요소로 바꾼다. */
export const DefenseTable = ({ headers, rows }: Props) => (
  <div className={styles.tableWrap}>
    <table className={styles.table}>
      <thead>
        <tr>
          {headers.map(header => (
            <th key={header} scope="col">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([head, ...cells]) => (
          <tr key={head}>
            <th scope="row">
              <CodeText>{head}</CodeText>
            </th>
            {cells.map((cell, index) => (
              <td key={index}>
                <CodeText>{cell}</CodeText>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
