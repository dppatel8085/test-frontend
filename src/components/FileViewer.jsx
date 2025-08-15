import React from "react";

const FileViewer = ({ file }) => {
  if (!file) {
    return <p>Select a file to view its content</p>;
  }

  if (file.type === "folder") {
    return <p>Folder selected: {file.name}</p>;
  }

  return (
    <div>
      <h4>File: {file.name}</h4>
      <p>File content placeholder...</p>
    </div>
  );
};

export default FileViewer;
