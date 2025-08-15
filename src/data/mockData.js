const fileSystem = {
  name: "root",
  type: "folder",
  children: [
    {
      name: "Documents",
      type: "folder",
      children: [
        { name: "resume.pdf", type: "file" },
        { name: "coverletter.docx", type: "file" }
      ]
    },
    {
      name: "Pictures",
      type: "folder",
      children: [
        { name: "vacation.png", type: "file" },
        { name: "profile.jpg", type: "file" }
      ]
    }
  ]
};

export default fileSystem;
