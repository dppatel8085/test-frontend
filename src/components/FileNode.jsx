import React, { useState } from "react";
import { FaFolder, FaFolderOpen, FaFile } from "react-icons/fa";

const FileNode = ({ node, onSelect }) => {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    if (node.type === "folder") {
      setExpanded(!expanded);
    }
    onSelect(node);
  };

  return (
    <div style={{ marginLeft: 20 }}>
      <div onClick={toggle} style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
        {node.type === "folder" ? (
          expanded ? <FaFolderOpen color="#f1c40f" /> : <FaFolder color="#f1c40f" />
        ) : (
          <FaFile />
        )}
        <span style={{ marginLeft: 5 }}>{node.name}</span>
      </div>
      {expanded && node.children && node.children.map((child, idx) => (
        <FileNode key={idx} node={child} onSelect={onSelect} />
      ))}
    </div>
  );
};

export default FileNode;
