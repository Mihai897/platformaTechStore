import React from 'react'
import { operatiuniZilnice } from './operatiuniZilnice'
import { NavLink, useNavigate, useOutletContext } from 'react-router-dom'
import { MdKeyboardCommandKey } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { PiShoppingCartLight } from "react-icons/pi";
import { LuUsers } from "react-icons/lu";
import { LuMessageSquare } from "react-icons/lu";
import { RiCoupon2Line } from "react-icons/ri";
import { IoIosStats } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { sistem } from './sistem';
import { GrSettingsOption } from 'react-icons/gr';
import { IoMdClose } from "react-icons/io";

const AdminSideBar = ({showSideBar,setShowSideBar}) => {
  const iconMap = {
    tablou: MdKeyboardCommandKey,
    catalog: BsBoxSeam,
    comenzi: PiShoppingCartLight,
    utilizatori: LuUsers,
    recenzii: LuMessageSquare,
    promotii: RiCoupon2Line,
    analitica: IoIosStats,
    setari: IoSettingsOutline
  }
  
  const navigate = useNavigate();
  return (
    <div
    onClick={()=>{
      setShowSideBar(false);
      document.body.classList.remove("overflow-hidden");
    }}
    className={`${showSideBar===true?"max-modf:fixed max-modf:inset-0 max-modf:bg-black/60 max-modf:z-100":""}`}>
      <div className={`fixed top-0 w-70  bg-fundal_card z-30  bottom-0 border-r border-r-bordura1 ${showSideBar===false?"max-modf:-translate-x-100":"max-modf:translate-x-0"} transition-all duration-300 ease-in-out`}>

        <div className='py-4.75 px-4 flex items-center space-x-3 select-none justify-between'>
          <div className='flex   items-center space-x-3 '>
            <div className='w-9 h-9 flex items-center justify-center bg-grad rounded-lg'>
              <GrSettingsOption className='shrink-0' size={22}/>
            </div>
            <div className='leading-3.5'>
              <p className='font-bold tracking-widest'>Tech<span className='bg-linear-to-r from-grad via-but_hover text-[18px] max-modf2:text-[16px] to-grad bg-clip-text text-transparent'>Store</span></p>
              <p className='text-[10px] max-modf2:text-[8px] text-text_secundar'>NEXT-GEN TECH</p>
            </div>
          </div>

          <button 
          onClick={()=>{
            setShowSideBar(false);
            document.body.classList.remove("overflow-hidden");
          }}
          className='text-text_secundar cursor-pointer modf:hidden px-2 py-2 rounded-lg border border-transparent hover:border-bordura1 hover:text-white hover:bg-grad/15 transition-all duration-300 ease-in-out'>
            <IoMdClose className='shrink-0 text-[18px]'/>
          </button>
        </div>



        <div className='  overflow-y-scroll scrollbar-thin h-[76%]'>
          <div className='px-4 pt-10 pb-3'>
            <p className='text-[13px] font-medium text-text_secundar '>OPERATIUNI ZILNICE</p>

            <ul className='mt-3 w-full space-y-1.5'>
              {
                operatiuniZilnice.map(o=>{
                  const Icon = iconMap[o.icon];
                  return(
                  <NavLink key={o.path} to={o.path} end={"/admin"}
                  className={({isActive})=>`${isActive?"text-grad  bg-grad/15 border border-bordura1":"hover:text-white text-text_secundar hover:bg-text_secundar/15 border border-fundal_card"} w-full flex px-3 py-1.5 items-center space-x-3 rounded-xl transition-all duration-300 ease-in-out`}
                  >
                    {Icon && <Icon className='shrink-0'/>}
                    <p>{o.nume}</p>
                  </NavLink>
                )
                })
              }
            </ul>
          </div>


          <div className='px-4 pt-4 pb-10'>
            <p className='text-[13px] font-medium text-text_secundar '>CRESTERE & SISTEM</p>

            <ul className='mt-3 w-full space-y-1.5'>
              {
                sistem.map(o=>{
                  const Icon = iconMap[o.icon];
                  return(
                  <NavLink key={o.path} to={o.path} end={"/admin"}
                  className={({isActive})=>`${isActive?"text-grad  bg-grad/15 border border-bordura1":"hover:text-white border border-fundal_card text-text_secundar hover:bg-text_secundar/15"} w-full flex px-3 py-1.5 items-center space-x-3 rounded-xl transition-all duration-300  ease-in-out`}
                  >
                    {Icon && <Icon className='shrink-0'/>}
                    <p>{o.nume}</p>
                  </NavLink>
                )
                })
              }
            </ul>
          </div>
        </div>


        <div className='flex items-center space-x-3 justify-between px-4 mt-5'>

          <div className='flex items-center space-x-3  text-[14px]'>
            <div className='w-10 h-10'>
              <img className='w-full rounded-full h-full' src={`pozaProfil/1.jpg`} alt="" />
            </div>
            <div>
              <p className='font-bold'>Alexandru Popa</p>
              <p className='text-grad'>Admin</p>
            </div>
          </div>

          <button 
          onClick={()=>navigate("/")}
          className='text-text_secundar hover:text-red-400 text-[19px] transition-all duration-300 ease-in-out cursor-pointer'>
            <FiLogOut className='shrink-0'/>
          </button>
        </div>

        
      </div>
    </div>
  )
}

export default AdminSideBar
