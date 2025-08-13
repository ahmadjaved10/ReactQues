import React, { useContext } from "react";
import { DocumentContext } from "../context/DocumentContext";

const TypingIndicator = () => {
  const { typingUser } = useContext(DocumentContext);

  return typingUser ? (
    <p style={{ fontStyle: "italic", color: "gray" }}>
      {typingUser} is typing...
    </p>
  ) : null;
};

export default TypingIndicator;
