const express = require("express");
const router = express();
const taskController = require("../controller/taskController");
const { authorization } = require("../middleware/auth");
router.post("/", authorization, taskController.createTask);
router.put("/:id", authorization, taskController.updateTaskStatus);
router.get("/", authorization, taskController.getAllTask);

module.exports = router;
