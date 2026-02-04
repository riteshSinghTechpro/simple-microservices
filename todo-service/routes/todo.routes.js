const router = require("express").Router();
const Todo = require("../models/todo.model");
const redisClient = require("../config/redis");

const CACHE_KEY = "todos:all";
const CACHE_TTL = 30; // seconds

/**
 * CREATE TODO
 * → invalidate cache
 */
router.post("/", async (req, res) => {
  console.log(`[${req.requestId}] Creating todo`);

  const todo = await Todo.create(req.body);

  // Invalidate cache
  await redisClient.del(CACHE_KEY);

  res.json(todo);
});

/**
 * GET TODOS
 * → Redis cache first
 */
router.get("/", async (req, res) => {
  console.log(`[${req.requestId}] Fetching todos`);

  const cachedTodos = await redisClient.get(CACHE_KEY);

  if (cachedTodos) {
    console.log(`[${req.requestId}] ✅ Cache HIT`);
    return res.json(JSON.parse(cachedTodos));
  }

  console.log(`[${req.requestId}] ❌ Cache MISS`);

  const todos = await Todo.find();

  await redisClient.setEx(
    CACHE_KEY,
    CACHE_TTL,
    JSON.stringify(todos)
  );

  res.json(todos);
});

module.exports = router;
