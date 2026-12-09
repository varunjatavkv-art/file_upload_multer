import mongoose from "mongoose";

export const dbConnection = async (uri) => {
  try {
    await mongoose.connect(uri);
    console.log(`Database connected successfully`);
  } catch (error) {
    console.log(`Error in db connection ${error}`);
  }
};
