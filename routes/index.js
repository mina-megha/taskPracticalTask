const express = require("express");
const router = express();

const userRouter = require("../routes/userRouter");
const taskRouter = require("../routes/taskRouter");

router.use("/users", userRouter);
router.use("/tasks", taskRouter);
module.exports = router;
