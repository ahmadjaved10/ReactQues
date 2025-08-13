import React, { useContext } from "react";
import { DocumentContext } from "../context/DocumentContext";

const Sidebar = () => {
  const { collaborators } = useContext(DocumentContext);

  return (
    <div style={{ border: "1px solid #ddd", padding: "10px" }}>
      <h4>Active Collaborators</h4>
      <ul>
        {collaborators.map((collaborator, index) => (
          <li key={index}>{collaborator}</li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
