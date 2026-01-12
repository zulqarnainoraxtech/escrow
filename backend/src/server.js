const express = require("express");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(express.json());

app.use("/api/users", require("./routes/user.routes"));
app.use("/api/escrow", require("./routes/escrow.routes"));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
