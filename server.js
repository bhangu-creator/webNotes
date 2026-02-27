//importing the required modules
const express= require("express");
const dotenv = require("dotenv")
const cors = require('cors');
dotenv.config();
const mongoose = require("mongoose");
const tasksRoutes = require("./routes/tasksRoutes");

const app = express();

app.use(cors());
app.use(express.json());



app.get('/',(req,res)=>res.send("heyyy"))

app.use("/tasks",tasksRoutes);

const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/tasks";

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });


