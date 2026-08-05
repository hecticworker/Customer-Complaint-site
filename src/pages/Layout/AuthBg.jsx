import React from 'react'
import { Outlet } from "react-router-dom";

export default function AuthBg(){
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#05070f] to-[#222432] px-6 py-10">

        <Outlet />
    </div>
  )
}

