import React from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { comenzile } from './comenzile';
import { FaArrowLeft } from "react-icons/fa6";
import { FiTruck } from "react-icons/fi";
import { FiClock } from "react-icons/fi";
import { MdOutlineContentCopy } from "react-icons/md";
import { GoShieldCheck } from "react-icons/go";
import { FaRegFilePdf } from "react-icons/fa";
import { RiPulseLine } from "react-icons/ri";
import { IoLocationOutline } from "react-icons/io5";
import { IoCubeOutline } from "react-icons/io5";
import { CiCreditCard1 } from "react-icons/ci";
import { BsCart3 } from "react-icons/bs";
import { TfiReload } from "react-icons/tfi";
import { CiStar } from "react-icons/ci";

const Comanda = () => {
  const {numeComanda} = useParams();
  const comanda = comenzile.find(c=>c.numeComanda === numeComanda);
  const navigate = useNavigate();
  return (
    <div className='max-w-screen-2xl mx-auto px-14   max-modf1:px-10 py-10 max-modf2:px-6'>
      
      <div className='flex justify-end mb-10'>
        <button onClick={()=>navigate("/comenzile-mele")} 
        className='flex bg-grad/15 px-3 py-1.5 rounded-xl border border-bordura1 text-[14px] transition-all duration-300 ease-in-out hover:bg-grad/30 shrink-0 cursor-pointer items-center  space-x-1.5'>
          <FaArrowLeft className='shrink-0 text-grad'/>
          <p>Inapoi la lista</p>
        </button>
      </div>

      <div className='bg-fundal_card px-3 py-3 rounded-xl border border-bordura1'>
        <div className='flex items-center space-x-3 justify-between'>
          <div>
            <div className='flex items-center space-x-3'>
              <p className='text-[24px] font-bold'>Comanada {comanda.numeComanda}</p>
              <div className='flex items-center space-x-1.5 bg-grad/15 px-3 border border-bordura1 py-0.5 rounded-xl text-[14px]'>
                <div className='w-3 h-3 bg-grad rounded-full animate-pulse '></div>
                <span>{comanda.statusComanda}</span>
              </div>
            </div>

            <div className='flex items-center space-x-3 text-[14px] mt-1.5 text-text_secundar'>
              <p>Plasata pe: <span className='text-white font-bold'>{comanda.data}</span></p>
              <p>&middot;</p>
              <p>Total: <span className='text-grad font-bold'>{comanda.totalPret} LEI</span></p>
              <p>&middot;</p>
              <p>{comanda.produseId.length} Produse</p>
            </div>
          </div>

          <div className='flex items-center space-x-3 bg-fundal_inp px-3 py-3 rounded-xl border border-bordura1'>
            <div className='shrink-0 px-3 py-3 bg-grad/15 rounded-xl text-[22px] text-grad border border-bordura1'>
              <FiTruck/>
            </div>
            <div className='text-[14px]'>
              <p className='text-text_secundar'>Curier: <span className='text-white'>{comanda.livrator}</span></p>
              <div className='flex items-center space-x-1.5'>
                <p className='text-grad'>AWB: 213213141</p>
                <MdOutlineContentCopy/>
              </div>
              <div className='flex items-center space-x-1.5 text-green-400'>
                <FiClock/>
                <p>Azi (14:00 - 17:00)</p>
              </div>
            </div>
          </div>
        </div>


        <div className='flex items-center space-x-3 justify-between mt-6 pt-3 border-t border-t-bordura1'>
          <div className='flex items-center space-x-1.5'>
            <GoShieldCheck className='shrink-0 text-green-400'/>
            <p className='text-[14px]'>Tranzactie securizata</p>
          </div>
          <button className='flex text-grad/80 cursor-pointer hover:text-grad transition-all duration-300 ease-in-out items-center space-x-1.5'>
            <FaRegFilePdf/>
            <p className='text-[14px]'>Descarca Factura Fiscala (PDF)</p>
          </button>
        </div>


      </div>


    </div>
  )
}

export default Comanda
