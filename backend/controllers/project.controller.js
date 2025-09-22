import projectModel from "../models/project.model.js";
import { validationResult } from "express-validator";
import * as projectService from "../services/project.service.js";
import userModel from "../models/user.model.js";

export const createProjectController = async (req, res) => {
    const errors = validationResult(req);

     if (!errors.isEmpty()) {
       return res.status(400).json({ errors: errors.array() });
    }
    
    try {
        const { name } = req.body;
        const loggedInUser = await userModel.findOne({ email: req.user.email });
        const userId = loggedInUser._id;

        const newProject = await projectService.createProject({ name, userId });

         return res.status(201).json(newProject);

    } catch (error) {
        
        console.error("Error creating project:", error.message);
        return  res.status(400).send(error.message);
    }
    
}

export const getAllProjectController = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
         const loggedInUser = await userModel.findOne({
           email: req.user.email,
         });
        
        const allUsersProjects = await projectService.getAllProjectByUserId({
            userId:loggedInUser._id
        })
         return res.status(201).json(allUsersProjects);
    } catch (error) {
          console.log(err);
          res.status(400).json({ error: err.message });
    }
}

export const addUserToProject = async (req, res) => {
   const errors = validationResult(req);

   if (!errors.isEmpty()) {
     return res.status(400).json({ errors: errors.array() });
  }

  try {
       const { projectId, users } = req.body;
      const loggedInUser = await userModel.findOne({
           email: req.user.email,
         });
    console.log("project id", projectId);
    console.log("user need to added ", users);
    console.log("user who is adding", loggedInUser);
    const updatedProject = await projectService.addUsersToProject({
      projectId,
      users,
      userId : loggedInUser._id
    })
    return res.status(201).json(updatedProject);

   } catch (error) {
      console.log(error);
      res.status(400).json({ error: error.message });
   }
}

export const getProjectByIdController = async (req, res) => {
  const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { projectId } = req.params;
    
    const project = await projectService.getProjectById({ projectId });
     return res.status(200).json({
       project,
     });

  } catch (error) {
    console.log("error here ", error);
    return res.status(400).json({ error: error.message });
  }
}