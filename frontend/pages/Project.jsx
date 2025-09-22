import React from "react";
import { useLocation } from "react-router-dom";
import Left from "./Components/Left";
import Right from "./Components/Right";

export default function Project() {
    const location = useLocation();
    console.log(location.state);
    return (
        <>
            <div className="flex w-screen h-screen">
                <Left />
                <Right/>
            </div>
        </>
    )
}