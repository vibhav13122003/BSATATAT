import React from "react";
import Sidebar from "@/components/layout/SideBar";
import Header from "@/components/layout/Header";
import Dashboard from "./(main)/dashboard/page";
import "./globals.css";

function Home() {
  return (
    <div className='flex h-screen bg-gray-100 font-sans'>
      <Sidebar />
      <main className='flex-1 flex flex-col overflow-y-auto'>
        <Header />
        <Dashboard />
      </main>
    </div>
  );
}

export default Home;
