const express = require("express");
const router =express.Router();
const {showTasks,addTasks} = require("../controllers/showTasksController");

router.get("/",showTasks);

router.post("/",addTasks);

module.exports=router;