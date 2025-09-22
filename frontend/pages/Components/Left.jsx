import React, { useState, useEffect, useContext } from "react";
import { MdGroups3 } from "react-icons/md";
import { IoMdPersonAdd } from "react-icons/io";
import { IoSend } from "react-icons/io5";
import { IoCloseCircleSharp } from "react-icons/io5";
import axios from "../../config/axios.js"
import { useLocation } from "react-router-dom";
import { initializeSocket, receiveMessage, sendMessage } from "../../config/socket.js";
import {UserContext} from "../../context/user.context.jsx"



export default function Left() {
        
  const [isSidepanel, setIsSidePanelOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(new Set());
  const [users, setUsers] = useState([]);
  const [project, setProject] = useState([]);
  const [message, setMessage] = useState("");
   const [messages, setMessages] = useState([]); 
  const location = useLocation();
  const { user } = useContext(UserContext);
  const messageBox = React.createRef();
  
  const handleUserClick = (id) => {
    setSelectedUserId((prevSelectedUserId) => {
      const newSelectedUserId = new Set(prevSelectedUserId);
      if (newSelectedUserId.has(id)) {
        newSelectedUserId.delete(id);
      } else {
        newSelectedUserId.add(id);
      }

      return newSelectedUserId;
    });
  };

  
  function addCollaborator() {
    
    if (!location.state || !location.state.project) {
      console.log(location.state);
      console.log(location.state.project);
       console.log(location.state.project._id);
       console.error("Project data is missing.");
       return;
    }
    axios
      .put("/projects/add-user", {
      projectId: location.state.project._id,
      users: Array.from(selectedUserId)
      })
      .then((res) => {
        console.log(res.data.users);
      })
      .catch((error) => {
        console.error("Error adding users:", error);
      });
  }
  //console.log("location ", location.state.project._id);

  function send() {
    console.log("user", user);
    sendMessage("project-message", {
      message,
      sender: user
      
    })
  setMessages((prevMessages) => [...prevMessages, { sender: user, message }]);
    setMessage("")
       appendOutgoingMessage(message);
  }
  
  useEffect(() => {
    initializeSocket(location.state.project._id);
    
    receiveMessage("project-message", data => {
      console.log(data);
        setMessages((prevMessages) => [
          ...prevMessages,
          { sender: user, message },
        ]);
      appendIncomingMessage(data);
    })
    axios
      .get(`/projects/get-project/${location.state.project._id}`)
      .then((res) => {
        console.log("colaborators", res.data.project);
        setProject(res.data.project);
      })
      .catch((error) => {
        console.error("Error getting collaborators:", error);
      });

  
    
    axios
      .get("/users/getallusers")
      .then((res) => {
        console.log("API Response:", res.data);
        if (Array.isArray(res.data)) {
          setUsers(res.data);
        } else {
          console.error("Unexpected data format:", res.data);
          setUsers([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, [location.state]);

  function appendIncomingMessage(messageObject) {
    const messageBox = document.querySelector('.message-box');
    const message = document.createElement("div");
    message.classList.add(
      "p-3",
      "m-1",
      "text-sm",
      "rounded-lg",
      "shadow-md",
      "max-w-56",
      "bg-white",
      "text-gray-800",
      "flex",
      "flex-col"
    );
    message.innerHTML = `
    <small class="opacity-65 text-xs">${messageObject.sender.email}</small>
    <p class="text-xs font-semibold text-gray-600">${messageObject.message}</p>
    `;
    
    messageBox.appendChild(message);
        scrollToBottom();

}
  

function appendOutgoingMessage(message) {
  const messageBox = document.querySelector(".message-box");
  const newMessage = document.createElement("div");

  // Outgoing message styling
  newMessage.classList.add(
    "p-4",
    "m-2",
    "text-sm",
    "rounded-lg",
    "shadow-md",
    "max-w-56",
    "bg-blue-500",
    "text-white",
    "flex",
    "flex-col",
    "self-end"
  );

  newMessage.innerHTML = `
        <small class="opacity-65 text-xs text-gray-200">You</small>
        <p class="text-s font-semibold">${message}</p>
    `;

  messageBox.appendChild(newMessage);
  scrollToBottom();
  }
  
 function scrollToBottom() {
   const messageBox = document.querySelector(".message-box");
   if (!messageBox) {
     console.warn("scrollToBottom: Message box not found.");
     return;
   }

   messageBox.scrollTop = messageBox.scrollHeight;
 }

  
  return (
    <>
      <div className="flex flex-col bg-slate-900 min-w-96">
        <header className="relative flex items-center h-20 p-4 bg-black">
          <div className="flex">
            <button
              className="flex items-center "
              onClick={() => setIsModalOpen(!isModalOpen)}
            >
              <IoMdPersonAdd />{" "}
              <p className="m-2 font-bold font-size-sm">Add Colaborator</p>
            </button>
          </div>

          <button
            className="absolute w-10 h-10 p-2 text-white -translate-y-1/2 bg-blue-800 rounded-full right-4 top-15 "
            onClick={() => setIsSidePanelOpen(!isSidepanel)}
          >
            <MdGroups3 size={26} />
          </button>
        </header>

        <div
          ref={messageBox}
          className="flex flex-col flex-grow gap-1 m-2 overflow-auto rounded-lg shadow-md bg-slate-900 1m-2 message-box max-h-146 max-w-94 "
        ></div>
        {/* <div
          ref={messageBox}
          className="flex flex-col flex-grow max-h-full gap-1 p-1 overflow-auto message-box scrollbar-hide"
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`${
                msg.sender._id === "ai" ? "max-w-80" : "max-w-52"
              } ${
                msg.sender._id == user._id.toString() && "ml-auto"
              }  message flex flex-col p-2 bg-slate-50 w-fit rounded-md`}
            >
              <small className="text-xs opacity-65">{msg.sender.email}</small>
              <div className="text-sm">
                {msg.sender._id === "ai" ? 
                  <Markdown>{msg.message}</Markdown> : // Pass msg.message inside Markdown
                msg.message}
              </div>
            </div>
          ))}
        </div> */}
        <footer className="absolute bottom-0 left-0 flex items-center h-12 px-4 w-96 bg-amber-50">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            type="text"
            placeholder="Type here"
            className="flex-grow h-10 px-4 border-none rounded-md input"
          />
          <button
            onClick={send}
            className="p-2 ml-2 text-lg text-white bg-blue-500 rounded-full"
          >
            <IoSend />
          </button>
        </footer>

        <div
          className={`sidePanel w-96 h-full flex flex-col gap-2 bg-slate-800 absolute transition-all ${
            isSidepanel ? "translate-x-0" : "-translate-x-full"
          } top-0`}
        >
          <header className="flex items-center justify-between p-6 px-4 bg-slate-950">
            <h1 className="text-lg font-semibold">Collaborators</h1>
            <button
              className="absolute text-white right-4 top-7"
              onClick={() => setIsSidePanelOpen(!isSidepanel)}
            >
              <IoCloseCircleSharp size={30} />
            </button>
          </header>
          <div className="users">
            {project.users &&
              project.users.map((user) => {
                return (
                  <div className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-700">
                    <div className="w-10 h-10 overflow-hidden rounded-full">
                      <img
                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                        alt="User"
                        className="object-cover w-full h-full"
                      />
                    </div>

                    <div className="text-white">
                      <h1 className="text-sm font-semibold">{user.name}</h1>
                      <small className="text-xs opacity-70">{user.email}</small>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm">
            <div className="relative flex flex-col gap-5 p-6 text-white rounded-lg w-96">
              {/* Close Button */}
              <button
                className="absolute top-2 right-2"
                onClick={() => setIsModalOpen(false)}
              >
                <IoCloseCircleSharp size={30} />
              </button>

              {/* Modal Content */}
              <div className="px-6 py-8 bg-indigo-700 rounded-xl ">
                <h1 className="text-lg font-bold">Add Collaborators</h1>
                <ul className="mt-4 overflow-y-auto max-h-70">
                  {users.map((user) => (
                    <li
                      key={user._id}
                      className={`flex items-center p-2 rounded-md cursor-pointer hover:bg-indigo-400 ${
                        selectedUserId.has(user._id) ? "bg-indigo-400" : ""
                      }`}
                      onClick={() => handleUserClick(user._id)}
                    >
                      <div className="w-12 h-12 overflow-hidden rounded-full">
                        <img
                          src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                          alt="User"
                        />
                      </div>
                      <div className="ml-3">
                        <h1 className="font-semibold text-white">
                          {user.name}
                        </h1>
                        <small className="text-gray-300">{user.email}</small>
                      </div>
                    </li>
                  ))}
                </ul>

                <button
                  className="w-full py-2 mt-4 font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-950"
                  onClick={() => {
                    console.log("Selected User ID:", selectedUserId);
                    addCollaborator();
                    setIsModalOpen(false);
                  }}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}