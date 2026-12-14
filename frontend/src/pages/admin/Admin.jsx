import React, { useState } from 'react'
import AdminSideBar from './AdminSideBar'
import { Outlet } from 'react-router-dom'

const Admin = () => {
  const [showSideBar,setShowSideBar] = useState(false);
  return (
    <div className={`max-w-screen-2xl mx-auto min-w-0 w-full`}>
      <AdminSideBar showSideBar={showSideBar} setShowSideBar={setShowSideBar}/>
      <Outlet context={{showSideBar,setShowSideBar}}/>
    </div>
  )
}

export default Admin
