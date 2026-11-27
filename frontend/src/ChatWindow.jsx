import React, { useContext, useState, useEffect } from 'react'
import "./ChatWindow.css";
import Chat from './Chat';
import { MyContext } from './MyContext';
import { ScaleLoader } from 'react-spinners';
function ChatWindow() {
    const { promt, setPromt, reply, setReply, currThread, setNewChat, setCurrThread, prevChats, setPrevChats } = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const getReply = async () => {
        setLoading(true);
        setNewChat(false)
        const options = {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                message: promt,
                threadId: currThread
            })
        };
        try {
            const response = await fetch("http://localhost:8000/api/chat", options);
            const res = await response.json();
            setReply(res.reply);
            console.log(res);
        }
        catch (err) {
            console.log(err);
        }
        setLoading(false);
    }
    // append new chat to data

    useEffect(() => {
        if (promt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, {
                    role: "user",
                    content: promt
                }, {
                    role: "assistent",
                    content: reply
                }]
            ))
        }
        setPromt("");
    }, [reply]);

    const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }

    return (<div className='chatWindow'>
        <div className='navbar'>
            <span>
                MyGpt <i className="fa-solid fa-angle-down"></i>
            </span>
            <div className="UserDiv" onClick={handleProfileClick}><span className='userDivIcon'><i className="fa-solid fa-user"></i></span></div>

        </div>

        {
            isOpen &&
            <div className='dropDown'>
                <div className="dropDownIcon"><i className="fa-solid fa-cart-plus"></i>Upgrade plan</div>
                <div className="dropDownIcon"><i className="fa-solid fa-gear"></i>Setting</div>
                <div className="dropDownIcon"><i className="fa-solid fa-arrow-right-from-bracket"></i>Log out</div>

            </div>
        }


        <Chat></Chat>
        <ScaleLoader color='#ffffff' loading={loading}></ScaleLoader>
        <div className='chatInput'>
            <div className="inputBox">
                <input placeholder='ask something'
                    value={promt}
                    onChange={(e) => setPromt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' ? getReply() : ''}>
                </input>
                <div id="submit" onClick={getReply}><i className="fa-solid fa-arrow-up"></i></div>
            </div>
            
            <p className='info'>Think Beyond, Know More<br></br>Bodhi AI can make mistaks,check info</p>
        </div>
    </div>);
}

export default ChatWindow;