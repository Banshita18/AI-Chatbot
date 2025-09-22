import app from "./app.js";
import connectedToDatabase from "./database/connection.js";
import dotenv from "dotenv";
import { Server } from "socket.io";
import { createServer } from "http";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import projectModel from "./models/project.model.js";
import { generateResult } from "./services/ai.service.js"; 

dotenv.config();

const port = process.env.PORT || 5000; 

const server = createServer(app);

const io = new Server(server, {
  cors: "*"
});

  
// Middleware
io.use(async (socket, next) => {
  try {
    console.log("Handshake Object:", socket.handshake);
    console.log("Handshake Object Query:", socket.handshake.query);
     console.log(
       "Handshake Object Query project/ID:",     //working well
       socket.handshake.query.projectId
     );
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
    const projectId = socket.handshake.query.projectId;

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
       console.error("projectId using  socket.handshake.query.projectId",projectId);
      return next(new Error("Invalid ProjectId"));
    }

    socket.project = await projectModel.findById(projectId);

    if (!token) {
      console.log("cant get token  :  Authorization Error")
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return next(new Error("Authentication error"));
    }
    socket.user = decoded;
       next();

  } catch (error) {
     next(error);
  }
})

io.on("connection", (socket) => {
  socket.roomId = socket.project._id.toString();
  console.log("A user connected");
  console.log(" socket roomId : ", socket.roomId);

  socket.join(socket.roomId);

  socket.on("project-message",  async data => {
    console.log("data", data);

    const promptIsPresentInMessage = data.message.includes('@prompt');

    if (promptIsPresentInMessage) {
      const prompt = data.message.replace('@promt', '');

      const result = await generateResult(prompt);

      io.to(socket.roomId).emit("project-message", {
        message: result,
        sender: {
          _id: 'ai',
          email: "My AI"
        }
      })
    }

    socket.broadcast.to(socket.roomId).emit("project-message", data);
  })

  socket.on("event", (data) => {
    console.log("Received event:", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
    //socket.leave(roomId);
  });
});

//connection 
connectedToDatabase().then(() => {
    server.listen(port, () => {
        console.log(`Connected to database and running on port ${port}`);
    });
}).catch((err) => console.log(err));