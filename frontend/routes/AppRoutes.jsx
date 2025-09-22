import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Login from "../pages/Login.jsx";
import Signup from "../pages/Signup.jsx";
import Project from "../pages/Project.jsx";
import UserAuth from "../src/UserAuth.jsx";


export default function AppRoutes() {
    return (
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <UserAuth>
                <Home />
              </UserAuth>
            }
          ></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route
            path="/project"
            element={
              <UserAuth>
                <Project />
              </UserAuth>
            }
          ></Route>
        </Routes>
      </BrowserRouter>
    );
}