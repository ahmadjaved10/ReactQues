import React, { useContext } from "react";
import { DocumentContext } from "../context/DocumentContext";

const UndoRedoPanel = () => {
  const { undo, redo } = useContext(DocumentContext);

  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={undo} style={{ marginRight: "10px" }}>
        Undo
      </button>
      <button onClick={redo}>Redo</button>
    </div>
  );
};

export default UndoRedoPanel;
