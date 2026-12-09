import express from "express";
import path from "path";
import { profileImageRouter } from "./routes/profile_image.js";
import { dbConnection } from "./db/connection.js";
import { config } from "dotenv";
config();

const app = express();
const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

dbConnection(MONGO_URI);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", (req, res) => {
  res.render("homepage");
});

app.use("/api", profileImageRouter);

app.listen(PORT, () => {
  console.log(`server is up and running on port: ${PORT}`);
});
