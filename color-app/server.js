// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());

mongoose.connect("mongodb+srv://saumyap1108:<db_password>@cluster0.dua4dxa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");

const itemSchema = new mongoose.Schema({
  name: String,
  description: String,
});

const Item = mongoose.model("Item", itemSchema);

app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.listen(5173, () => console.log("Server running on port 5173"));
