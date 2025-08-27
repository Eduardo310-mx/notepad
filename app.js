import express from "express";
import notesRouter from "./api/notes.js"
const app = express();
export default app;

//4
app.use(express.json());

app.route("/").get((req, res) => {
  res.send("I am in app.js");
});

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

//5
app.use("/notes", notesRouter);


// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
