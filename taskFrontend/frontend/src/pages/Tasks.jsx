import {useState,useEffect} from "react";
import axios from "axios";
import {API_BASE_URL,ENDPOINTS} from "../endpoints";
function Tasks()
{
    const [text,setText]=useState("")
    const [serverMessage, setServerMessage]= useState("");


//whenever the text changes the timer gets reset
    useEffect(()=>
    {
        const timeout=setTimeout(()=>
        {
            if(text.trim()!==""){
                saveText(text);
            }
        },1000);

        return ()=>clearTimeout(timeout);
    },[text]);

    //whenever the servermessage changes it gets printed

    useEffect(()=>
    {
        console.log(serverMessage);
    },[serverMessage]);

    //whenever page refreshes the data present in db should get displayed on text area
    useEffect(()=>
    {
        const getTasks = async ()=>
        {
            console.log("saa")
            try{
                const response= await axios.get(API_BASE_URL+ENDPOINTS.GETTASKS)
                console.log("jejejej")
                setText(response.data.taskList)
        }catch(err)
        {
            console.log("error while getting tasks",err)

        }

        }
        getTasks();


    },[]);

    const saveText= async (text)=>
    {
        try{
        const response = await axios.post(API_BASE_URL+ENDPOINTS.ADDTASKS,{userTasks:text})
        setServerMessage(`${response.data.message} - ${Date.now()}`);      
      }catch(err)
        {
            setServerMessage(`${err} - ${Date.now()}`); 
        }
    }


    return (
        <div className="ml-5 mt-5 mr-5">
            <textarea  className="w-full h-80 p-2 border-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"  value={text} name="text" placeholder="save your notes here" onChange={(e)=>setText(e.target.value)}></textarea>
        </div>


    )
}

export default Tasks;