
const Task = require("../models/tasks");
const showTasks = async (req,res)=>
{

    try{
    const task= await Task.findOne();
    if(!task){
        return res.status(400).json({error:"no tasks found"});
    }
    res.status(200).json({taskList:task.task})
    }catch(err)
    {
        res.status(500).json({error:"error occurred while fetching the tasks",err});
    }

}

const addTasks = async (req, res) => {
  try {
    const { userTasks } = req.body;
    console.log("here",userTasks)
    if (!userTasks) {
      return res.status(400).json({ error: "no tasks received" });
    }

    const task = await Task.findOneAndUpdate(
      {},
      { task: userTasks },
      { upsert: true, returnDocument: 'after' } 
    );

    res.status(201).json({ message: "tasks added" });
  } catch (err) {
    res.status(500).json({ error: "Error adding tasks" });
  }
};   

module.exports={showTasks,addTasks};