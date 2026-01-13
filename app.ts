import express from "express";
import path from "path";
import userRoutes from "./routes/router";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../view"));

app.use("/", userRoutes);

app.get("/test", (req, res) => {
  res.render("users");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
