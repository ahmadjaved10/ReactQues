import React, { useContext } from "react";
import { DocumentContext } from "../context/DocumentContext";

const Editor = () => {
  const { content, setContent, addHistory } = useContext(DocumentContext);

  const handleChange = (e) => {
    addHistory(content);
    setContent(e.target.value);
  };

  return (
    <textarea
      value={content}
      onChange={handleChange}
      placeholder="Start typing..."
      rows={10}
      cols={50}
      style={{ width: "100%", padding: "10px" }}
    />
  );
};

export default Editor;
