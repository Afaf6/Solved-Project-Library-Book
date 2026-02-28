require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded());


// DB Connection
// Refactor Promises To async/await

async function connnectDB () {
  try { await mongoose.connect(process.env.DB_URL)
    console.log("MongoDB Connected")
  } catch (error) {
    console.error("DB Connection Error:", error);
  }
}
 connnectDB() 

app.use("/api", bookRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
