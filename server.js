import express from "express";
import { students } from "./students.router.js";
import { connection } from "./db.js";
const app = express();
app.use(express.json());
app.use('/students', students)

students.get("/", async (req, res) => {
  try {
    const data = await connection.query("SELECT 1");
    res.json({
      db: "school_db",
      time: data[0][0].Time,
    });
  } catch (error) {
    res.status(500).json({
      db: "error",
      message: err.message,
    });
  }
});
await connection.query("CREATE TABLE IF NOT EXISTS students (id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(100), age INT, class_name VARCHAR(20))");
console.log("mysql connected"); 


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
