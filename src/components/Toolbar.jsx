import React from "react";

const Toolbar = ({ onCreateFile, onCreateFolder, onDelete, onRename }) => {
  return (
    <div style={{ marginBottom: 10 }}>
      <button onClick={onCreateFile}>+ File</button>
      <button onClick={onCreateFolder}>+ Folder</button>
      <button onClick={onRename}>Rename</button>
      <button onClick={onDelete} style={{ color: "red" }}>Delete</button>
    </div>
  );
};

export default Toolbar;
