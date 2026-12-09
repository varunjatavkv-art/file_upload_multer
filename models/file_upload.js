import mongoose from "mongoose";

const fileUploadSchema = mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
  },
  { timeStamps: true },
);

export const fileUpload = mongoose.model("fileUpload", fileUploadSchema);
