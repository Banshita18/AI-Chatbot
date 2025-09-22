import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/user.context.jsx';
import { FaPlus } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { RxPerson } from "react-icons/rx";
import axios from '../config/axios.js';
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { user } = useContext(UserContext);
  const [projectName, setProjectName] = useState("");
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  // Fetch all projects
  useEffect(() => { 
    axios.get('/projects/all')
      .then(res => setProjects(res.data))
      .catch(err => console.log(err));
  }, []);

  // Create a new project
  const createProject = async (e) => {
    e.preventDefault();
    const name = projectName.trim();

    if (!name) {
      alert("Project name cannot be empty");
      return;
    }

    try {
      const res = await axios.post("/projects/create", { name });
      setProjects(prev => [...prev, res.data]); // update UI
      setProjectName(""); // reset input
      document.getElementById("my_modal_1").close();
      alert("Project created successfully!");
    } catch (error) {
      if (error.response && error.response.status === 400) {
        alert(error.response.data || "Project name already exists");
      } else {
        console.log(error);
        alert("Something went wrong");
      }
    }
  };

  return (
    <main className="p-0">
      <div className="flex flex-wrap gap-3 projects whitespace-nowrap">
        <div className="project">
          <button
            className="flex items-center gap-2 p-4 py-2 m-4 text-white bg-blue-500 rounded-lg btn"
            onClick={() => document.getElementById("my_modal_1").showModal()}
          >
            Create Project <FaPlus />
          </button>

          {projects.map((project) => (
            <div
              key={project._id}
              onClick={() => navigate(`/project`, { state: { project } })}
              className="flex flex-col gap-2 p-4 bg-black border rounded-md cursor-pointer projects border-slate-300 min-w-52 hover:bg-slate-600"
            >
              <h2 className="font-semibold">{project.name}</h2>
              <div className="flex items-center gap-2 m-2">
                <RxPerson />
                <p>Collaborators: {project.users.length}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for creating project */}
      <dialog id="my_modal_1" className="modal">
        <div className="relative modal-box">
          <div className="modal-action">
            <form method="dialog" className="absolute top-2 right-2">
              <button className="btn"><MdClose /></button>
            </form>
          </div>

          <div className="m-4">
            <h3 className="text-lg font-bold">Write Project Name</h3>
            <form onSubmit={createProject}>
              <input
                type="text"
                placeholder="Type here"
                className="w-full max-w-xs mt-2.5 input input-bordered"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
              <div className="flex justify-center mt-2.5">
                <button
                  type="submit"
                  className="px-4 py-1 my-4 text-white bg-blue-500 rounded-lg shadow-md hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </main>
  );
};

export default Home;
