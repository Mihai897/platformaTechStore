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

const AdminComenzi = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();

  const [tipStatus,setTipStatus] = useState(1);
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
            <p className='font-bold text-[19px]'>Comenzi & Livrari</p>
            <p className='text-[14px] text-text_secundar'>Procesare comenzi clienti si schimbare status.</p>
          </div>

          
        </div>
      </div>


      <div className={`mt-25 px-4 modf:ml-70`}>
        <div className='border px-3 py-3 rounded-xl border-bordura1 bg-fundal_card text-[12.5px] max-modf3:space-y-3 flex modf3:items-center space-x-3 modf3:justify-between max-modf3:flex-col'>
          
          <ul className='flex items-center space-x-3 overflow-x-auto overflow-hidden scrollbar-thin max-modf2:w-full max-modf3:w-full py-2'>
             
             {
              [
                {id:1,nume:"Toate"},
                {id:2,nume:"Noi"},
                {id:3,nume:"In procesare"},
                {id:4,nume:"Expediate"},
                {id:5,nume:"Livrate"},
                {id:6,nume:"Anulate"}
              ].map(r=>(
                <li 
                onClick={()=>{setTipStatus(r.id)}}
                key={r.id} className={`shrink-0 px-3 py-1 rounded-lg  border border-bordura1 cursor-pointer transition-all duration-300 ease-in-out font-medium  ${tipStatus===r.id?"bg-grad/15 text-grad":"text-text_secundar bg-fundal_principal hover:text-white"}`}>
                  <p className='shrink-0'>{r.nume}</p>
                </li>
              ))
             }

            
          </ul>


          <div className='shrink-0 '>
            <div className='relative   text-text_placeholder'>
              <input className='border pr-3 pl-8 py-1 rounded-lg outline-0 focus:ring-1 focus:ring-grad transition-all duration-300 ease-in-out bg-fundal_inp border-bordura1 w-80 max-modf3:w-full placeholder:text-text_placeholder' placeholder='Cauta ID comana, client, AWB...' type="text" name="" id="" />
              <FiSearch className='shrink-0 text-[16px] top-1/2 -translate-y-1/2 absolute left-3'/>
            </div>
          </div>
        </div>
      </div>


      <div className='modf:ml-70  px-4 my-6 '>
        <div className='border border-bordura1   rounded-xl bg-fundal_card'>
          



          <div className='overflow-x-auto scrollbar-thin min-w-0 '>
            <ul className='min-w-max w-full'>
              <li className=' rounded-t-xl px-3 py-3 bg-fundal_principal text-[13px] flex text-text_secundar font-medium pr-3'>
                <div className='shrink-0 max-modf7:w-25 modf7:w-[12%]'><p>ID COMANDA</p></div>
                <div className='shrink-0 max-modf7:w-45 modf7:w-[25%]'><p>CLIENT & ORAS</p></div>
                <div className='shrink-0 max-modf7:w-35 modf7:w-[15%]'><p>CURIER & AWB</p></div>
                <div className='shrink-0 max-modf7:w-28 modf7:w-[13%]'><p>METODA PLATA</p></div>
                
                <div className='shrink-0 max-modf7:w-28  modf7:w-[12%]'><p>TOTAL</p></div>
                <div className='shrink-0 max-modf7:w-30  modf7:w-[11%]'><p>STATUS</p></div>
                <div className='shrink-0 max-modf7:w-24 text-end modf7:w-[12%]'><p>DETALII</p></div>
              </li>

              {/* lista comenzilor  */}

              <li className='border-t border-t-bordura1 px-3 py-3  text-[13px] flex text-text_secundar font-medium  items-center '>
                <div className='shrink-0  font-medium max-modf7:w-25 modf7:w-[12%] '>
                  <p className='text-grad font-medium pr-1.5'>TS-9045</p>
                  
                </div>

                <div className='shrink-0 text-white max-modf7:w-45 modf7:w-[25%]'>
                  <p className='text-grad'>Mihai Dumitrescu</p>
                  <p className='text-text_secundar'>Timisoara</p>
                </div>

                <div className='shrink-0 text-white max-modf7:w-35 modf7:w-[15%]'>
                  <p>Sameday Easybox</p>
                  <p className='font-normal text-text_secundar  text-[12px]'>AWB: neemis</p>
                </div>

                <div className='shrink-0 max-modf7:w-28  modf7:w-[13%]  flex items-start'><p >Card Online</p></div>

                <div className='shrink-0 max-modf7:w-28  modf7:w-[12%]  flex items-start text-white font-medium'><p>8.599,99 Lei</p></div>

                <div className='shrink-0 max-modf7:w-30 modf7:w-[11%]  flex items-start'><p className='bg-grad/15 text-grad rounded-lg border border-bordura1 px-3 shrink-0 py-0.5'>In progres</p></div>

                <div className='shrink-0 justify-end modf7:w-[12%] flex items-start  space-x-3 max-modf7:w-24'>
                  <button className='bg-grad/15 px-2 py-2 rounded-lg border shrink-0 border-bordura1 text-white hover:bg-grad/50 cursor-pointer  transition-all duration-300 font-normal ease-in-out'>
                    <p className='shrink-0'>Detalii / AWB</p>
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

export default AdminComenzi
