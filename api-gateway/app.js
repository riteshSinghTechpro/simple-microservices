require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const axios = require("axios");
const { v4: uuidv4 } = require("uuid");
const config = require("./config");

const app = express();
app.use(express.json());

/* Request ID */
app.use((req, res, next) => {
  req.requestId = uuidv4();
  res.setHeader("X-Request-Id", req.requestId);
  next();
});

/* Logging */
morgan.token("request-id", req => req.requestId);
app.use(morgan("[:request-id] :method :url :status :response-time ms"));

/* Create todo */
app.post("/api/v1/todos", async (req, res) => {
  try {
    const response = await axios.post(
      `${config.TODO_SERVICE_URL}/todos`,
      req.body,
      {
        headers: { "X-Request-Id": req.requestId },
        timeout: 5000
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(502).json({
      error: "Todo service unavailable",
      requestId: req.requestId
    });
  }
});

/* Get todos */
app.get("/api/v1/todos", async (req, res) => {
  try {
    const response = await axios.get(
      `${config.TODO_SERVICE_URL}/todos`,
      {
        headers: { "X-Request-Id": req.requestId },
        timeout: 5000
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(502).json({
      error: "Todo service unavailable",
      requestId: req.requestId
    });
  }
});

/* Health */
app.get("/health", (req, res) => {
  res.json({ status: "API Gateway running" });
});

app.listen(4032, () =>
  console.log("API Gateway running on port 4032")
);
