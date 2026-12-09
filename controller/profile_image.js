import { fileUpload } from "../models/file_upload.js";

export const uploadProfile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("No file uploaded");
    }
    const { filename, path } = req.file;
    console.log(req.file);

    const file_upload = await fileUpload({
      fileName: filename,
      filePath: path,
    });
    file_upload.save();
  } catch (error) {
    return res.status(500).send("Internal Server error");
  }
  return res.redirect("/");
};
