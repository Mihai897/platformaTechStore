import React, { useState } from 'react'
import { FaRegTrashAlt } from "react-icons/fa";
import { produse } from '../home/produse';
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";
import { IoReload } from "react-icons/io5";
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa6";
import { RiShining2Line } from "react-icons/ri";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { FiUser } from "react-icons/fi";
import CosStep1 from './CosStep1';
import CosStep2 from './CosStep2';
import CosStep3 from './CosStep3';

const CosCumparaturi = () => {
  const navigate = useNavigate();
  const [searchParams,setSearchParams] = useSearchParams();
  const location = useLocation();
  const step = Number(searchParams.get("step")||1);
  const isCos = step===1;
  const isLocatieLivrare = step===2;
  const isPlata = step===3;
  
  return (
    <div className='max-w-screen-2xl mx-auto px-14   max-modf1:px-10 py-10 max-modf2:px-6'>


      <div className='flex max-modf4:text-[14px] max-modf2:text-[12px] items-center  justify-center'>
        <div className={`flex items-center space-x-1.5  ${isCos?"text-grad":"text-green-400"}`}>
          <span className={`${isCos?"border-grad":"border-green-400"} text-[14px] max-modf2:text-[12px] px-2 py-0.5 font-bold bg-fundal_card/90 border  shrink-0 rounded-full`}>1</span>
          <p>1. Cosul Tau</p>
        </div>

        <div className={`w-10 max-modf4:w-5 mx-3 max-modf2:mx-1 h-0.5   mt-1.5 ${isCos?"bg-text_secundar/30":"bg-green-400"}`}></div>


        <div className={`flex items-center space-x-1.5  ${isCos?"text-text_secundar/60":isLocatieLivrare?"text-grad":"text-green-400"}`}>
          <span className={` text-[14px] max-modf2:text-[12px] px-2 py-0.5 font-bold  border  shrink-0 rounded-full ${isCos?"bg-text_secundar/30 border-text_secundar/30":isLocatieLivrare?"bg-fundal_card/90 border-grad":"bg-fundal_card/90 text-green-400"}`}>2</span>
          <p>2. Locatie Livrare</p>
        </div>

        <div className={`w-10 max-modf4:w-5 mx-3 max-modf2:mx-1 h-0.5 ${isPlata?"bg-green-400":"bg-text_secundar/30"}  mt-1.5`}></div>


        <div className={`flex items-center space-x-1.5 ${isPlata?"text-grad":"text-text_secundar/60"}`}>
          <span className={` text-[14px] max-modf2:text-[12px] px-2 py-0.5 font-bold  border  shrink-0 rounded-full ${isPlata?"bg-fundal_card/90 border-grad":"bg-text_secundar/30 border-text_secundar/30"}`}>3</span>
          <p>3. Plata</p>
        </div>





      </div>


      <div className='flex max-modf:space-y-3 modf:space-x-3 items-start max-modf:flex-col mt-5'>


        {isCos &&(
          <CosStep1/>
        )}

        {isLocatieLivrare && (
          <CosStep2/>
        )}

        {
          isPlata &&(
            <CosStep3/>
          )
        }





        <div className='border border-bordura1 w-75 bg-fundal_card px-3 py-3 rounded-xl modf:sticky max-modf:w-full top-3 shrink-0'>
          <div>
            <p className='font-medium text-[22px]'>Sumar Comanda</p>
          </div>

          <div className='mt-3 flex items-center space-x-1.5 justify-between text-[14px]'>
            <p className='text-text_secundar'>Subtotal produse:</p>
            <p className='font-bold'>4928.99 LEI</p>
          </div>


          <div className='mt-3 flex items-center space-x-1.5 justify-between text-[14px]'>
            <p className='text-text_secundar'>Transport:</p>
            <p className='font-bold text-grad'>GRATUIT</p>
          </div>

          <div className='mt-3 flex items-center space-x-1.5 justify-between text-[14px]'>
            <p className='text-text_secundar'>TVA inclus (19%)</p>
            <p className='text-text_secundar'>936.32 LEI</p>
          </div>

          <div className='mt-6 flex items-center space-x-1.5 justify-between text-[14px] '>
            <div>
              <p className='text-text_principal font-bold'>Total de plata:</p>
              <p className='text-text_secundar text-[12px]'>Toate taxele incluse</p>
            </div>
            <p className='text-hovr3 text-[19px] '>936.32 LEI</p>
          </div>

          
          <p className='text-text_secundar mt-5 text-[12.5px]'>Ai un cod de reducere sau voucher?</p>
          <div className='mt-3 flex items-center space-x-1.5  text-[14px] '>
            
            <input className='w-full bg-fundal_inp px-3 py-1.5 rounded-lg border border-bordura outline-0 focus:ring-1 focus:ring-grad' type="text" name="" placeholder='EX: TECH10' id="" />
            <button className='cursor-pointer bg-fundal_inp px-3 py-1.5 rounded-lg border-bordura1 border text-grad hover:bg-fundal_inp/70 transition-all duration-300 ease-in-out'>Aplica</button>
          </div>


          <div className='mt-6'>
            {isCos && (<button onClick={()=>{setSearchParams({step:2})}} className='w-full flex space-x-3 justify-center bg-linear-to-r via-grad to-grad from-hovr3/80 border-bordura1 cursor-pointer items-center  px-3 py-3 rounded-xl border'>
              <p>Continua</p>
              <FaArrowRight/>
            </button>)}
            {isLocatieLivrare && (<button onClick={()=>{setSearchParams({step:3})}} className='w-full flex space-x-3 justify-center bg-linear-to-r via-grad to-grad from-hovr3/80 border-bordura1 cursor-pointer items-center  px-3 py-3 rounded-xl border'>
              <p>Continua spre Plata</p>
              <FaArrowRight/>
            </button>)}
            {isPlata && (<button onClick={()=>{navigate("/comanda-plasata")}} className='w-full flex space-x-3 justify-center bg-linear-to-r via-grad to-grad from-hovr3/80 border-bordura1 cursor-pointer items-center  px-3 py-3 rounded-xl border'>
              <p>Plaseaza comanda</p>
              <FaArrowRight/>
            </button>)}
          </div>


          <div className='mt-10'>
            <p className='text-center text-[12px] text-text_secundar'>Metode de plata acceptate:</p>

            <div className='grid grid-cols-2 text-center mt-3 gap-3 text-[14px]'>
              <p className='border px-3 py-1 border-bordura1 rounded-lg'>VISA</p>
              <p className='border px-3 py-1 border-bordura1 rounded-lg'>Mastercard</p>
              <p className='border px-3 py-1 border-bordura1 rounded-lg'>Apple Pay</p>
              <p className='border px-3 py-1 border-bordura1 rounded-lg'>Ramburs</p>
            </div>
          </div>
          

          



        </div>
      </div>


    </div>
  )
}

export default CosCumparaturi
