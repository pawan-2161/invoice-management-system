import React from 'react'

import Sidebar from "../components/layout/Sidebar";

import Navbar from "../components/layout/Navbar";

import Footer from "../components/layout/Footer";

import { Outlet } from "react-router-dom";

export default function DashboardLayout(){

    return(

        <div className="flex">

            <Sidebar/>

            <div className="flex-1">

                <Navbar/>

                <div className="p-5 min-h-screen">

                    <Outlet/>

                </div>

                <Footer/>

            </div>

        </div>

    )

}