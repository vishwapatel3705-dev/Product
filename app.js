const express = require("express");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Product = require("./models/product");

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 4000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");

app.get("/", async (req, res) => {
  const items = await Product.find();
  res.render("index", { items });
});

app.get("/new", (req, res) => {
  res.render("new");
});

app.post("/items", async (req, res) => {
  const { name, price, quantity } = req.body;
  await Product.create({ name, price, quantity });
  res.redirect("/");
});

app.get("/items/:id/edit", async (req, res) => {
  const item = await Product.findById(req.params.id);
  res.render("edit", { item });
});

app
  .route("/items/:id")
  .put(async (req, res) => {
    const { name, price, quantity } = req.body;
    await Product.findByIdAndUpdate(req.params.id, {
      name,
      price,
      quantity,
    });
    res.redirect("/");
  })
  .delete(async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/");
  });

app.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`),
);
