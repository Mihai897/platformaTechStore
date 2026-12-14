import React, { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { useOutletContext, useSearchParams } from 'react-router-dom';
 
import { LuTicketPlus } from "react-icons/lu";

const AdminPromotii = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();
   
  return (
    <div>
      <div className={`fixed top-0 left-0 right-0 flex space-x-4 modf:px-4 items-center border-b border-b-bordura  max-modf:px-4 bg-fundal_principal z-10`}>
        
        {showSideBar===false && (<button onClick={()=>{
          setShowSideBar(!showSideBar);
        }} 
        className='modf:hidden cursor-pointer px-2 border border-bordura1 py-2 bg-grad/15 rounded-lg hover:text-grad transition-all duration-300 ease-in-out text-[19px]'>
          <RxHamburgerMenu className='shrink-0'/>
        </button>)}

        <div className='w-full modf:ml-66 py-3  modf:px-4 '>
          <div>
            <p className='font-bold text-[19px]'>Promotii & Cupoane</p>
            <p className='text-[14px] text-text_secundar'>Coduri de reducere active, limite utlizare si campanii.</p>
          </div>

          
        </div>
      </div>


      <div className={`mt-25 flex modf2:items-center max-modf2:space-y-1.5 max-modf2:items-start modf2:space-x-3 modf2:justify-between px-4 modf:ml-70 max-modf2:flex-col`}>
        <div>
          <p className='font-bold text-[15px]'>Cupoane de Reducere & Campanii Active</p>
          <p className='text-[13px] text-text_secundar'>Creeaza coduri promotionale si controleaza limitele de utilizare</p>
        </div>

        <button className='shrink-0 flex items-center space-x-1.5 bg-grad px-3 py-1.5 rounded-xl text-[14px] font-medium cursor-pointer hover:bg-grad/90 transition-all duration-300 ease-in-out'>
          <LuTicketPlus/>
          <p>Creeaza Cupon Nou</p>
        </button>
      </div>


      <div className='modf:ml-70  px-4 my-4 '>
        <ul className='grid grid-cols-3 gap-3'>
          s
        </ul>
      </div>
    </div>
  )
}

export default AdminPromotii
