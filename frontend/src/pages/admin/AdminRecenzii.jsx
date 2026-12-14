import React, { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { MdArrowRightAlt } from "react-icons/md";
import { FiSearch } from "react-icons/fi";
import { FiPlusCircle } from "react-icons/fi";
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { categorii_produse } from '../home/categorii_produse';
import { FaRegTrashCan, FaStar } from "react-icons/fa6";
import { GoPencil } from "react-icons/go";
import { IoClose } from 'react-icons/io5';
const AdminRecenzii = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();
  const [showEdit,setShowEdit] = useState("modelare");
  const [openTichet,setOpenTichet] = useState(null);
  return (
    <div>
      <div className={`fixed top-0 left-0 right-0 flex space-x-4 modf:px-4 items-center border-b border-b-bordura  max-modf:px-4  bg-fundal_principal z-10`}>
        
        {showSideBar===false && (<button onClick={()=>{
          setShowSideBar(!showSideBar);
        }} 
        className='modf:hidden cursor-pointer px-2 border border-bordura1 py-2 bg-grad/15 rounded-lg hover:text-grad transition-all duration-300 ease-in-out text-[19px]'>
          <RxHamburgerMenu className='shrink-0'/>
        </button>)}

        <div className='w-full modf:ml-66 py-3  modf:px-4 '>
          <div>
            <p className='font-bold text-[19px]'>Recenzii & Suport Clienti</p>
            <p className='text-[14px] text-text_secundar'>Modelare pareri clienti, raspunsuri oficiale si tichete.</p>
          </div>

          
        </div>
      </div>


      <div className={`mt-24 px-4 flex items-center border-b pb-5 border-b-bordura1 space-x-3 text-[14px] modf:ml-70 max-modf2:flex-col max-modf2:items-start max-modf2:space-y-3`}>
        <button onClick={()=>{setShowEdit("modelare")}} 
        className={`border px-3 py-1 bg-grad/15 border-bordura1  cursor-pointer transition-all duration-300  ease-in-out ${showEdit==="modelare"?"text-grad":"text-text_secundar hover:bg-grad/30"} font-medium rounded-xl `}>Modelare Recenzii Produse</button>
        <button onClick={()=>{setShowEdit("tichet")}} 
        className={`border px-3 py-1 bg-grad/15 border-bordura1  cursor-pointer transition-all duration-300  ease-in-out ${showEdit==="tichet"?"text-grad":"text-text_secundar hover:bg-grad/30"} font-medium rounded-xl `}>Tichete Suport</button>
      </div>


      {showEdit==="modelare" && (
        <ul className='modf:ml-70  px-4 my-4 '>
          <li className='border px-4 py-4 rounded-xl bg-fundal_card border-bordura1'>
            <div className='flex modf3:items-center modf3:space-x-3 modf3:justify-between max-modf3:flex-col max-modf3:space-y-1.5'>
              <div className='text-[14px]'>
                <p className='text-text_secundar'><span className='text-white font-medium'>Mihai Dumitrescu</span> despre <span className='text-grad font-medium'>Laptop Gaming ASUS ROG STRIX G16</span></p>
              </div>

              <div className='flex items-center space-x-3 text-[12px]'>
                <ul className='flex items-center space-x-0.5'>
                  {
                    [1,2,3,4,5].map(star=>(
                      <li key={star}>
                        <FaStar className='shrink-0 text-yellow-400'/>
                      </li>
                    ))
                  }
                </ul>

                <p className='text-green-400 bg-grad/15 px-3 py-0.5 rounded-xl border border-bordura'>Aprobata</p>
              </div>
            </div>

            <p className='text-text_secundar'>Performanta exceptionala in 2K si temperaturi foarte bune datorita metalului lichid.</p>

            <div className='bg-fundal_principal mt-3 px-3 py-2 rounded-xl border-l-3 border-l-grad'>
              <p className='text-text_secundar text-[14px]'><span className='text-grad font-medium text-[15px]'>Raspuns TechStore:</span> Multumim pentru recenzie, Mihai! Spor la gaming!</p>
            </div>


            <div className='flex items-center space-x-3 mt-4'>
              <button className='text-green-400 bg-green-400/15 cursor-pointer hover:bg-green-400/30 transition-all duration-300 ease-in-out font-medium text-[14px] border border-bordura px-3 py-1 rounded-lg'>Aproba</button>
              <button className='text-grad bg-grad/15 cursor-pointer hover:bg-grad/30 transition-all duration-300 ease-in-out text-[14px] border border-bordura px-3 py-1 font-medium rounded-lg'>Raspunde Oficial</button>
            </div>
          </li>
        </ul>)
      }



      {showEdit==="tichet" && (<div className='modf:ml-70  px-4 my-4 '>
        <ul className='grid grid-cols-2 gap-3'>


          <li key={1} className='text-[14px] border px-4 py-4 rounded-xl border-bordura1 bg-fundal_card'>
            <div>
              <p className='text-grad font-medium'>#RMA-401</p>
              <p className='font-bold'>Solicitare retur / schimb marime rucsac ROG</p>
              <p className='mt-1 text-text_secundar'>Client: <span className='text-white font-bold'>Radu Ionescu</span></p>
            </div>

            <button
            onClick={()=>{setOpenTichet(1);
              document.body.classList.add("overflow-hidden")
            }}

            className='w-full mt-4 bg-grad/15 px-3 py-1.5 rounded-xl hover:bg-grad/30 cursor-pointer text-grad font-medium transition-all duration-300 ease-in-out'>Deschide Conversatia</button>

            {
              openTichet ===1 && (
                <div className='fixed inset-0 bg-black z-40 flex items-center px-4 py-4 justify-center'>
                  <div className='border border-bordura1 px-4 py-4 rounded-xl bg-fundal_card w-110'>
                    
                    <div className='flex items-center space-x-5 justify-between'>
                      <p className='font-bold text-[15px]'>#RMA-401: Solicitare retur / schimb marime rucsac ROG</p>
                      <button onClick={()=>{
                        setOpenTichet(null);
                        document.body.classList.remove("overflow-hidden")
                      }}>
                        <IoClose className='shrink-0 text-[22px] text-text_secundar cursor-pointer hover:text-white  transition-all duration-300 ease-in-out'/>
                      </button>
                    </div>
                    <p className='text-text_secundar text-[13px] border-b pb-3 border-b-bordura1'>Client: Radu Ionescu</p>

                    <div className='bg-fundal_principal mt-3 px-3 py-3'>
                      <div className='text-text_secundar font-medium bg-fundal_card px-3 py-3 rounded-xl'>
                        <p className='text-[12px]'>Radu Ionescu</p>
                        <p>Buna ziua, am comandat rucsacul de 15" dar laptopul meu este de 17". Putem face schimb?</p>
                      </div>
                    </div>


                    <div className='mt-3 flex items-center space-x-3'>
                      <input className='border px-3 py-1.5 outline-0 focus:ring-2 focus:ring-grad rounded-xl w-full border-bordura1' type="text" name="" placeholder='Scrie mesajul catre client...' id="" />
                      <button 
                      onClick={()=>{
                        setOpenTichet(null);
                        document.body.classList.remove("overflow-hidden")
                      }}
                      className='bg-grad px-3 py-1 rounded-xl   font-medium hover:bg-grad/80 transition-all duration-300 ease-in-out cursor-pointer'>Trimite</button>
                    </div>
                  </div>
                </div>
              )
            }

          </li>

          
          <li className='text-[14px] border px-4 py-4 rounded-xl border-bordura1 bg-fundal_card'>
            <div>
              <p className='text-grad font-medium'>#RMA-401</p>
              <p className='font-bold'>Solicitare retur / schimb marime rucsac ROG</p>
              <p className='mt-1 text-text_secundar'>Client: <span className='text-white font-bold'>Radu Ionescu</span></p>
            </div>

            <button className='w-full mt-4 bg-grad/15 px-3 py-1.5 rounded-xl hover:bg-grad/30 cursor-pointer text-grad font-medium transition-all duration-300 ease-in-out'>Deschide Conversatia</button>
          </li>

          <li className='text-[14px] border px-4 py-4 rounded-xl border-bordura1 bg-fundal_card'>
            <div>
              <p className='text-grad font-medium'>#RMA-401</p>
              <p className='font-bold'>Solicitare retur / schimb marime rucsac ROG</p>
              <p className='mt-1 text-text_secundar'>Client: <span className='text-white font-bold'>Radu Ionescu</span></p>
            </div>

            <button className='w-full mt-4 bg-grad/15 px-3 py-1.5 rounded-xl hover:bg-grad/30 cursor-pointer text-grad font-medium transition-all duration-300 ease-in-out'>Deschide Conversatia</button>
          </li>

          <li className='text-[14px] border px-4 py-4 rounded-xl border-bordura1 bg-fundal_card'>
            <div>
              <p className='text-grad font-medium'>#RMA-401</p>
              <p className='font-bold'>Solicitare retur / schimb marime rucsac ROG</p>
              <p className='mt-1 text-text_secundar'>Client: <span className='text-white font-bold'>Radu Ionescu</span></p>
            </div>

            <button className='w-full mt-4 bg-grad/15 px-3 py-1.5 rounded-xl hover:bg-grad/30 cursor-pointer text-grad font-medium transition-all duration-300 ease-in-out'>Deschide Conversatia</button>
          </li>

          <li className='text-[14px] border px-4 py-4 rounded-xl border-bordura1 bg-fundal_card'>
            <div>
              <p className='text-grad font-medium'>#RMA-401</p>
              <p className='font-bold'>Solicitare retur / schimb marime rucsac ROG</p>
              <p className='mt-1 text-text_secundar'>Client: <span className='text-white font-bold'>Radu Ionescu</span></p>
            </div>

            <button className='w-full mt-4 bg-grad/15 px-3 py-1.5 rounded-xl hover:bg-grad/30 cursor-pointer text-grad font-medium transition-all duration-300 ease-in-out'>Deschide Conversatia</button>
          </li>


        </ul>
      </div>)}

      
    </div>
  )
}

export default AdminRecenzii
