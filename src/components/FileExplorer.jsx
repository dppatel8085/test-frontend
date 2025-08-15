import React, { useState } from "react";
import FileNode from "./FileNode";
import FileViewer from "./FileViewer";
import Toolbar from "./Toolbar";
// import mockData from "../data/mockData";
import mockData from '../data/mockData'

const FileExplorer = () => {
  const [fileSystem, setFileSystem] = useState(mockData);
  const [selected, setSelected] = useState(null);

  const handleSelect = (node) => setSelected(node);

  const handleCreate = (type) => {
    if (!selected || selected.type !== "folder") {
      alert("Select a folder to create inside.");
      return;
    }
    const name = prompt(`Enter ${type} name:`);
    if (!name) return;
    selected.children.push({ name, type, children: type === "folder" ? [] : undefined });
    setFileSystem({ ...fileSystem });
  };

  const handleRename = () => {
    if (!selected) return alert("Select a file/folder first.");
    const name = prompt("Enter new name:", selected.name);
    if (!name) return;
    selected.name = name;
    setFileSystem({ ...fileSystem });
  };

  const handleDelete = () => {
    if (!selected || selected.name === "root") return alert("Cannot delete root.");
    const recursiveDelete = (node, target) => {
      if (!node.children) return;
      node.children = node.children.filter((child) => {
        if (child === target) return false;
        recursiveDelete(child, target);
        return true;
      });
    };
    recursiveDelete(fileSystem, selected);
    setSelected(null);
    setFileSystem({ ...fileSystem });
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Left Panel */}
      <div style={{ width: 300, borderRight: "1px solid #ccc", padding: 10 }}>
        <Toolbar
          onCreateFile={() => handleCreate("file")}
          onCreateFolder={() => handleCreate("folder")}
          onRename={handleRename}
          onDelete={handleDelete}
        />
        <FileNode node={fileSystem} onSelect={handleSelect} />
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, padding: 10 }}>
        <FileViewer file={selected} />
      </div>
    </div>
  );
};

export default FileExplorer;
