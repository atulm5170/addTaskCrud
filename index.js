const express = require("express");
const app = express();

const path = require("path");
const port = process.env.PORT || 8080;
const methodOverride = require("method-override");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

// Temporary DB
let tasks = [];

// GET (Show all tasks)
app.get("/", (req, res) => {
      res.render("code.ejs", { tasks });
});

//  POST (Add task)
app.post("/add", (req, res) => {
      let { task } = req.body;
      if (task.trim() !== "") {
            tasks.push(task);
      }
      res.redirect("/");
});

//  DELETE (Remove task)
app.delete("/delete/:id", (req, res) => {
      let id = req.params.id;
      tasks.splice(id, 1);
      res.redirect("/");
});

// Server start
app.listen(port, () => {
      console.log("Server running on port", port);
});
