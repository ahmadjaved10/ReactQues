import React from "react";
import { DocumentProvider } from "./context/DocumentContext";
import Editor from "./components/Editor";
import Sidebar from "./components/Sidebar";
import UndoRedoPanel from "./components/UndoRedoPanel";
import TypingIndicator from "./components/TypingIndicator";

const App = () => {
  return (
    <DocumentProvider>
      <div style={{ display: "flex", flexDirection: "column", padding: "20px" }}>
        <h1>Collaborative Document Editor</h1>
        <TypingIndicator />
        <Editor />
        <UndoRedoPanel />
        <Sidebar />
      </div>
    </DocumentProvider>
  );
};

export default App;
