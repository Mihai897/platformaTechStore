import React, { useState } from 'react'
import { IoCardOutline } from "react-icons/io5";
import { BsCash } from "react-icons/bs";

const CosStep3 = () => {
  const [checkPlata,setCheckPlata] = useState("");
  return (
    <div className='bg-fundal_card px-3 py-3 rounded-xl w-full border border-bordura1'>
      <p className='text-[22px] font-medium'>Metode de Plata</p>

      <ul className='space-y-3 mt-3'>
        <li key={"card"} className={`  border border-bordura1 rounded-lg`}>
          <button onClick={()=>{setCheckPlata("card");}} className={`flex  px-3 py-3 w-full select-none cursor-pointer space-x-3 items-center`}>
            <input onChange={()=>{setCheckPlata("card");}} checked={checkPlata==="card"} type="radio" name="" id="" />
            <div className='flex items-center space-x-3 w-full'>

              <div className='flex items-center space-x-3'>
                <div className='px-3 py-3 text-[19px] rounded-lg text-grad bg-grad/15  shrink-0'>
                  <IoCardOutline className='shrink-0'/>
                </div>
                <div className='text-start'>
                  <p className='font-bold'>Card Bancar</p>
                  <p className='text-text_secundar text-[14px]'>Visa, Mastercard, Maestro</p>
                </div>
              </div>

              
            </div>
          </button>

          {
            checkPlata==="card" &&(
              <div className='px-3 py-3 grid grid-cols-2 gap-3'>
                <div>
                  <p className='text-[14px] text-text_secundar'>Numar Card</p>
                  <input className='border w-full px-3 py-1.5 mt-1.5 border-bordura1 bg-fundal_inp rounded-lg outline-0 focus:ring-1 focus:ring-grad' type="text" placeholder='Ex: 4532 3333 3333 3333' name="" id="" />
                </div>
                <div>
                  <p className='text-[14px] text-text_secundar'>Nume pe Card</p>
                  <input className='border w-full px-3 py-1.5 mt-1.5 border-bordura1 bg-fundal_inp rounded-lg outline-0 focus:ring-1 focus:ring-grad' type="text" placeholder='Ex: Alexandru Popescu' name="" id="" />
                </div>
                <div>
                  <p className='text-[14px] text-text_secundar'>Data Expirarii</p>
                  <input className='border w-full px-3 py-1.5 mt-1.5 border-bordura1 bg-fundal_inp rounded-lg outline-0 focus:ring-1 flex   justify-center focus:ring-grad' type="month" name="" id="" />
                </div>
                <div>
                  <p className='text-[14px] text-text_secundar'>CVV / CVC</p>
                  <input  className='border w-full px-3 py-1.5 mt-1.5 border-bordura1 bg-fundal_inp rounded-lg text-center outline-0 focus:ring-1 focus:ring-grad' type="text" style={{ WebkitTextSecurity: "disc" }} maxLength={3} name="" id="" />
                </div>
              </div>
            )
          }
        </li>


        <li key={"cash"} onClick={()=>{setCheckPlata("cash");}} className={`flex select-none cursor-pointer items-center space-x-3 px-3 py-3 border border-bordura1 rounded-lg`}>
          <input onChange={()=>{setCheckPlata("cash");}} checked={checkPlata==="cash"} type="radio" name="" id="" />
          <div className='flex items-center space-x-3 justify-between w-full'>

            <div className='flex items-center space-x-3'>
              <div className='px-3 py-3 text-[19px] rounded-lg text-green-400 bg-green-500/15  shrink-0'>
                <BsCash className='shrink-0'/>
              </div>
              <div className=''>
                <p className='font-bold'>Ramburs la livrare</p>
                <p className='text-text_secundar text-[14px]'>Platesti direct la agentul de curierat la primirea coletului</p>
              </div>
            </div>

            <div className='shrink-0'>
              <p className='text-[12px] text-text_secundar shrink-0'>+5 LEI taxa procesare</p>
            </div>

          </div>
        </li>
        
      </ul>
    </div>
  )
}

export default CosStep3
