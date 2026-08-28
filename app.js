const express = require("express");
const connectDB = require("./config/db.js");
const mongoose = require("mongoose");
const Project = require("./models/project.js");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index", {
    username: "Сергей",
  });
});

app.get("/portfolio", async (req, res) => {
  const projects = await Project.find();
  res.render("portfolio", {
    projects,
  });
});

app.get("/portfolio/:id", async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    return res.render("project", { project });
  }
  res.status(404);
  res.render("error");
});

app.get("/portfolio/:id/edit", async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).render("error");
  }

  res.render("edit-project", { project });
});

app.post("/portfolio/:id/edit", async (req, res) => {
  const { title, description } = req.body;

  await Project.updateOne(
    { _id: req.params.id },
    {
      title,
      description,
    },
  );

  res.redirect(`/portfolio/${req.params.id}`);
});

app.post("/portfolio/:id/delete", async (req, res) => {
  await Project.deleteOne({
    _id: req.params.id,
  });

  res.redirect("/portfolio");
});

app.get("/add-project", (req, res) => {
  res.render("add-project");
});

app.post("/add-project", async (req, res) => {
  const { title, description } = req.body;
  if (!title.trim() || !description.trim()) {
    return res.send("Заполните все поля");
  }

  await Project.create({
    title,
    description,
  });
  res.redirect("/portfolio");
});

app.get("/contacts", (req, res) => {
  res.render("contacts");
});

app.use((req, res) => {
  res.status(404);
  res.render("error");
});

connectDB();

app.listen(PORT, () => {
  console.log(`Порт - ${PORT}, запущен`);
});
