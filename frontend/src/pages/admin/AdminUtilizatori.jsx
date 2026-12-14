import React, { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { MdArrowRightAlt } from "react-icons/md";
import { FiSearch } from "react-icons/fi";
import { FiPlusCircle } from "react-icons/fi";
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { categorii_produse } from '../home/categorii_produse';
import { FaRegTrashCan } from "react-icons/fa6";
import { GoPencil } from "react-icons/go";

import { FiUser } from "react-icons/fi";
import { PiBuildingApartment } from "react-icons/pi";
import { GoShieldCheck } from "react-icons/go";

const AdminUtilizatori = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();
  const [showRoluri,setShowRoluri] = useState(false);
  const [roluri,setRoluri] = useState("toate");
  const rolurile = [
    {id:1,rol:"Client"},
    {id:2,rol:"Firlma"},
    {id:3,rol:"Moderator"},
    {id:4,rol:"Admin"},
  ]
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
            <p className='font-bold text-[19px]'>Utilizatori & Clienti</p>
            <p className='text-[14px] text-text_secundar'>Gestionare conturi, companii si permisiuni.</p>
          </div>

          
        </div>
      </div>

      
      <ul className='mt-25 px-4 modf:ml-70 grid grid-cols-3 gap-3 max-modf1:grid-cols-2 max-modf2:grid-cols-1'>

        <li className='flex items-center space-x-3 justify-between px-3 py-3 rounded-xl border border-bordura1 bg-fundal_card'>
          <div>
            <p className='text-[14px] text-text_secundar'>Clienti Persoane Fizice</p>
            <p className='font-bold text-[22px]'>45</p>
          </div>

          <div className='px-2 py-2 bg-grad/15 rounded-xl border border-bordura1 text-[19px] text-grad'>
            <FiUser className='shrink-0'/>
          </div>
        </li>

        <li className='flex items-center space-x-3 justify-between px-3 py-3 rounded-xl border border-bordura1 bg-fundal_card'>
          <div>
            <p className='text-[14px] text-text_secundar'>Companii Inregistrate</p>
            <p className='font-bold text-[22px]'>5</p>
          </div>

          <div className='px-2 py-2 bg-grad/15 rounded-xl border border-bordura1 text-[19px] text-grad'>
            <PiBuildingApartment className='shrink-0'/>
          </div>
        </li>

        <li className='flex items-center space-x-3 justify-between px-3 py-3 rounded-xl border border-bordura1 bg-fundal_card'>
          <div>
            <p className='text-[14px] text-text_secundar'>Echipa Administrare</p>
            <p className='font-bold text-[22px]'>6 membri</p>
          </div>

          <div className='px-2 py-2 bg-purple-400/15 rounded-xl border border-bordura1 text-[19px] text-purple-400'>
            <GoShieldCheck className='shrink-0'/>
          </div>
        </li>



      </ul>

      <div className={`mt-6 px-4 modf:ml-70`}>
        <div className='border px-3 py-3 rounded-xl border-bordura1 bg-fundal_card text-[12.5px] flex modf3:items-center modf3:space-x-3 modf3:justify-between max-modf3:flex-col max-modf3:space-y-2 max-modf3:items-start'>
          <div className='flex modf2:items-center modf2:space-x-3  max-modf2:flex-col max-modf3:w-full'>
            <div className='relative  text-text_placeholder max-modf3:w-full'>
              <input className='border pr-3 pl-8 py-1 rounded-lg outline-0 focus:ring-1 focus:ring-grad transition-all duration-300 ease-in-out bg-fundal_inp border-bordura1 w-100 max-mod3 max-modf3:w-full placeholder:text-text_placeholder' placeholder='Cauta nume, email, CUI firma...' type="text" name="" id="" />
              <FiSearch className='shrink-0 text-[16px] top-1/2 -translate-y-1/2 absolute left-3'/>
            </div>

          
            
          </div>


          <div className='shrink-0 '>
            <div className='relative  max-modf2:w-full'>
              <button
              onClick={()=>{setShowRoluri(!showRoluri);}}
              className={`flex items-center border w-50 max-modf2:w-full justify-between px-3 py-1  border-bordura1 bg-fundal_principal cursor-pointer space-x-3 ${showRoluri===false?"rounded-lg":"rounded-t-lg"}`}>
                <p>Toate rolurile</p>
                {showRoluri===false?<IoIosArrowDown/>:<IoIosArrowUp/>}
              </button>

              <ul className={`absolute border w-full transition-all duration-300 ease-in-out overflow-hidden overflow-y-auto scrollbar-none border-bordura1  bg-fundal_principal rounded-b-lg ${showRoluri===false?"max-h-0 opacity-0":"max-h-100 opacity-100 z-20"}`}>
                <li className='cursor-pointer px-3 py-1 hover:bg-fundal_card transition-all duration-300 ease-in-out ' key={"toate"}>
                  <p>Toate rolurile</p>
                </li>
                {
                  rolurile.map(r=>(
                    <li className='cursor-pointer px-3 py-1 hover:bg-fundal_card transition-all duration-300 ease-in-out ' key={r.id}>
                      <p>{r.rol}</p>
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
        </div>
      </div>


      <div className='modf:ml-70  px-4 my-6 '>
        <div className='border border-bordura1   rounded-xl bg-fundal_card'>
          



          <div className='overflow-x-auto scrollbar-thin min-w-0 '>
            <ul className='min-w-max w-full'>
              <li className=' rounded-t-xl px-3 py-3 bg-fundal_principal text-[13px] flex text-text_secundar font-medium pr-3'>
                <div className='shrink-0  max-modf5:w-55 modf5:w-[30%]'><p>UTILIZATOR</p></div>
                <div className='shrink-0  max-modf5:w-49 modf5:w-[15%]'><p>ROL</p></div>
                <div className='shrink-0  max-modf5:w-30 modf5:w-[10%]'><p>COMENZI</p></div>
                <div className='shrink-0  max-modf5:w-31.5 modf5:w-[15%]'><p>TOTAL CHELTUIT</p></div>
                <div className='shrink-0  max-modf5:w-45 modf5:w-[15%]'><p>STATUS CONT</p></div>
                
                <div className='shrink-0 max-modf5:w-24 text-end modf5:w-[15%]'><p>ACTIUNI</p></div>
              </li>

              {/* lista comenzilor  */}

              <li className='border-t border-t-bordura1 px-3 py-3  text-[13px] flex text-text_secundar font-medium  items-center '>
                <div className='shrink-0 break-all font-medium  max-modf5:w-55 modf5:w-[30%]'>
                  <p className='text-white pr-1.5'>Mihai Dumitrescu</p>
                  <p className='mr-1.5'>mihai.dumitrescu@gmail.com</p>
                </div>


                <div className='shrink-0 text-white  max-modf5:w-49 modf5:w-[15%]'>
                  <p className='text-grad'>Client</p>
                  <p className='text-text_secundar'>-</p>
                </div>


                <div className='shrink-0 text-white max-modf5:w-30 modf5:w-[10%] '>
                  <p>7</p>
                </div>
                <div className='shrink-0 text-white max-modf5:w-31.5 modf5:w-[15%] '>
                  <p>14.599,99 Lei</p>
                </div>


                <div className='shrink-0 max-modf5:w-45   modf5:w-[15%]  flex items-start'><p className='bg-orange-400/15 text-orange-400 rounded-lg border border-bordura px-3 py-0.5'>Activ</p></div>

                <div className='shrink-0 justify-end modf5:w-[15%] flex items-start  space-x-3 max-modf5:w-24'>
                  <button className='bg-grad/15 px-3 py-1 rounded-lg border border-bordura1 text-white hover:bg-grad/50 cursor-pointer  transition-all duration-300 ease-in-out'>
                    <p className='shrink-0'>Profil</p>
                  </button>
                  <button className='bg-grad/15 px-3 py-1 rounded-lg border border-bordura1 text-white hover:bg-grad/50 cursor-pointer  transition-all duration-300 ease-in-out'>
                    <p className='shrink-0'>Suspenda</p>
                  </button>
                </div>
              </li>
              

            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminUtilizatori
