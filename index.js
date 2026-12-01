require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.get("/", (req, res) => {
  res.json({ status: "API Tasklist a funcionar!" });
});

app.get("/tasks", async (req, res) => {
  const { data, error } = await supabase.from("tasks").select("*");
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/tasks", async (req, res) => {
  const { title } = req.body;
  const { data, error } = await supabase
    .from("tasks")
    .insert([{ title, completed: false }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor a correr na porta " + PORT);
});
