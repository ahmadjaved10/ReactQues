import React, { createContext, useState, useCallback, useMemo } from "react";

export const DocumentContext = createContext();

export const DocumentProvider = ({ children }) => {
  const [content, setContent] = useState("");
  const [collaborators, setCollaborators] = useState(["User A", "User B"]);
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [typingUser, setTypingUser] = useState("");

  const addHistory = useCallback((prevContent) => {
    setHistory((prev) => [...prev, prevContent]);
    setRedoStack([]);
  }, []);

  const undo = useCallback(() => {
    if (history.length > 0) {
      const lastContent = history.pop();
      setRedoStack((prev) => [content, ...prev]);
      setContent(lastContent);
    }
  }, [content, history]);

  const redo = useCallback(() => {
    if (redoStack.length > 0) {
      const nextContent = redoStack.shift();
      setHistory((prev) => [...prev, content]);
      setContent(nextContent);
    }
  }, [content, redoStack]);

  const contextValue = useMemo(
    () => ({
      content,
      setContent,
      collaborators,
      typingUser,
      setTypingUser,
      undo,
      redo,
      addHistory,
    }),
    [content, collaborators, typingUser, undo, redo, addHistory]
  );

  return (
    <DocumentContext.Provider value={contextValue}>
      {children}
    </DocumentContext.Provider>
  );
};
