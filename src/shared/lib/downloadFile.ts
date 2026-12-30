interface IFile {
  name: string;
  type: string;
  content: string;
}

/** 화면에서 만든 글을 파일로 받는다. */
export const downloadFile = ({ name, type, content }: IFile) => {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};
