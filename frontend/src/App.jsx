import { useState } from 'react'
import Sidebar from './Sidebar';
import ChatWindow from './ChatWindow';
import Chat from './Chat';
import './App.css'
import { MyContext } from './MyContext';

import {v1 as uuidv1} from "uuid";
function App() {
  const [promt,setPromt]=useState("");
  const [reply,setReply]=useState(null);
  const [currThread,setCurrThread]=useState(uuidv1());
  const [prevChats,setPrevChats]=useState([]);
  const [newChat,setNewChat]=useState(true);
  const [allThread,setAllThread]=useState([]);
  const providerValues = {
    promt,setPromt,reply,setReply,currThread,setCurrThread,newChat,setNewChat
    ,prevChats,setPrevChats,allThread,setAllThread
  };

  return (
    <div className="app">
      <MyContext.Provider value={providerValues}>
       
        <Sidebar />
         <ChatWindow />
       
      </MyContext.Provider>
    </div>
  )
}

export default App
