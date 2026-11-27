import React, { useEffect } from 'react'
import "./Sidebar.css";
import { useContext } from 'react';
import {MyContext}  from './MyContext';
import logo from "./assets/blacklogo.png"
import {v1 as uuidv1} from "uuid";
function Sidebar() {

   const {allThread,setAllThread,currThread,setNewChat,setPromt,setPrevChats,setReply,setCurrThread}=useContext(MyContext);
   
   
   const getAllThreads=async()=>{
      try{
       const responce=await fetch("http://localhost:8000/api/thread");
       const res=await responce.json();
       const filterData=res.map(thread=>({threadId:thread.threadId,title:thread.title}))
       console.log(res);
       setAllThread(filterData)
      }
      catch(err){
         console.log(err);
      }
   }

   useEffect(()=>{
      getAllThreads();
   },[currThread]);

   const newChat=()=>{
      setNewChat(true);
      setPromt("");
      setReply(null);
      setCurrThread(uuidv1());
      setPrevChats([]);
   }

   const changeThread=async(threadId)=>{
   setCurrThread(threadId);
   try{
    const response= await fetch(`http://localhost:8000/api/thread/${threadId}`);
    const res=await response.json();
    console.log(res);
    setPrevChats(res);
    setNewChat(false);
    setReply(null);
   }catch(err){
      console.log(err);
   }
   };


   const deleteThread=async(threadId)=>{
 try{
const responce =await fetch(`http://localhost:8000/api/thread/${threadId}`,{method:"DELETE"});
const res=await responce.json();
console.log(res);

// update thread

setAllThread(prev=>prev.filter(thread=>thread.threadId !==threadId));
if(threadId===currThread){
   newChat();
}

}
 catch(err){
   console.log(err);
 }
   }

    return ( <section className='sidebar'>
     <button onClick={newChat}>
        <img src={logo} alt="logo" className='logo' /> 

      <span><i className="fa-regular fa-pen-to-square"></i></span>
     </button>
 
 <ul className='history'>
   {
      allThread?.map((thread,idx)=>(
         <li key={idx} onClick={()=>changeThread(thread.threadId)}
         className={thread.threadId===currThread?"highlighted":" "}>{thread.title}
         <i className="fa-regular fa-trash-can"
         onClick={(e)=>{
            e.stopPropagation();
            deleteThread(thread.threadId)
         }}></i></li>
      ))
   }
    
 </ul>

 <div className='sign'>
    <p>By Vinayak</p>
 </div>



    </section> );
}

export default Sidebar;