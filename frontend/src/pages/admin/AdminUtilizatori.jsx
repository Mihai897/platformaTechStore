import React from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { useOutletContext, useSearchParams } from 'react-router-dom';
const AdminUtilizatori = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();
  return (
    <div>
      <div className={`fixed top-0 left-0 right-0 flex space-x-4 modf:px-4 items-center border-b border-b-bordura  max-modf:px-4 `}>
        
        {showSideBar===false && (<button onClick={()=>{
          setShowSideBar(!showSideBar);
        }} 
        className='modf:hidden cursor-pointer px-2 border border-bordura1 py-2 bg-grad/15 rounded-lg hover:text-grad transition-all duration-300 ease-in-out text-[19px]'>
          <RxHamburgerMenu className='shrink-0'/>
        </button>)}

        <div className='w-full modf:ml-66 py-3  modf:px-4 '>
          <div>
            <p className='font-bold text-[19px]'>Tablou de Comanda</p>
            <p className='text-[14px] text-text_secundar'>Monitorizare in timp real a vanzarilor, stocurilor si comenzilor TechStore.</p>
          </div>

          
        </div>
      </div>


      <div className={`mt-19 px-4 modf:ml-70`}>
        s
      </div>
    </div>
  )
}

export default AdminUtilizatori
