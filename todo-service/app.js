require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const config = require("./config");

const app = express();
app.use(express.json());


app.use((req, res, next) => {
  req.requestId = req.headers["x-request-id"] || "unknown";
  console.log(`[${req.requestId}] Todo Service received request`);
  next();
});

morgan.token("request-id", req => req.requestId);
app.use(
  morgan("[:request-id] :method :url :status :response-time ms")
);

mongoose.connect(config.MONGO_URI)
  .then(() => console.log("MongoDB connected"));

app.use("/todos", require("./routes/todo.routes"));

const PORT = 4033;
app.listen(PORT, () => {
  console.log(`Todo Service running on port ${PORT}`);
});
