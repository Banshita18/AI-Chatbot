
import React from "react";
export default function Right({ aiMessages = [] }) {
  return (
    <div className="right-component">
      {aiMessages.map((msg, index) => (
        <div key={index} className="p-3 m-2 text-white bg-blue-500 rounded-lg">
          <small className="text-xs opacity-65">
            {msg.sender?.email || "AI"}
          </small>
          <p className="text-sm">{msg.message}</p>
        </div>
      ))}
    </div>
  );
}
