import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Pages/Home/Home";
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import About from "./Components/Pages/About/About";
import CategoryPage from "./Components/CategoryPage/CategoryPage";
import Process from "./Components/Pages/Processs/process";
import Contact from "./Components/Pages/Contact/Contact";


const App =()=>{
    const router = createBrowserRouter([
        {
            path: '/home',
            element:  <Home/>,
        },
        {
            path: '/about',
            element:  <About />,
        },
        {
            path: '/process',
            element: <Process/> ,
        },
        {
            path: '/contact',
            element: <Contact/> ,
        },
        {
            path: '/fruits',
            element:  <CategoryPage />,
        },
    ])
    return(
        <RouterProvider router={router}/>
    )
}
export default App;