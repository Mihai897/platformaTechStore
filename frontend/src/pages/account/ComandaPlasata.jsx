import React from 'react'
import { FaRegCheckCircle } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";

import { MdContentCopy } from "react-icons/md";
import { FaRegCalendar } from "react-icons/fa";
import { FiTruck } from "react-icons/fi";
import { IoCubeOutline } from "react-icons/io5";
import { CiHome } from "react-icons/ci";
import { FaRegBell } from "react-icons/fa";
import { FaRegFilePdf } from "react-icons/fa";import { IoLocationOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { RiPulseLine } from "react-icons/ri";
import { produse } from '../home/produse';

const ComandaPlasata = () => {
  return (
    <div className='max-w-screen-2xl mx-auto px-14   max-modf1:px-10 py-10 max-modf2:px-6'>
      <div className='bg-fundal_card px-6 rounded-xl border justify-center flex flex-col border-bordura py-10 '>
        <div className='mx-auto bg-green-400/15 px-3 py-3 rounded-full text-green-400 text-[52px] animate-pulse'>
          <FaCircleCheck />
        </div>
        <div className='mx-auto mt-5  '>
          <p className='font-medium tracking-wide text-[34px] max-modf2:text-[28px] text-center'>Iti multumim pentru comanda, Alexandru!</p>
          <p className='text-center w-[78%] max-modf4:w-full mt-1.5 mx-auto'>Comanda ta <span className='text-grad font-bold'>#TS-98412</span> a fost inregistrata cu succes si este trimisa catre depozitul nostru pentru pregatire.</p>
          <p className='mt-1 text-center text-text_secundar text-[15px]'>Am trimis o confirmare detaliata si factura pe adresa <span className='text-white underline'>alexandru.popesc@email.com</span>.</p>
        </div>

        <div className='mt-8 grid grid-cols-4 gap-3 max-modf:grid-cols-2 max-modf4:grid-cols-1'>


          <div className='bg-fundal_inp px-3 py-3 rounded-xl border border-bordura'>
            <p className='text-text_secundar text-[15px]'>NUMAR COMANDA</p>
            <div className='flex items-center space-x-3 mt-1.5 justify-between'>
              <p className='font-bold break-all whitespace-normal'>#TS-98412</p>
              <MdContentCopy className='text-grad cursor-pointer text-[18px] shrink-0'/>
            </div>
          </div>

          <div className='bg-fundal_inp px-3 py-3 rounded-xl border border-bordura'>
            <p className='text-text_secundar text-[15px]'>DATA PLASARII</p>
            <div className='flex items-center space-x-3 mt-1.5  '>
              <FaRegCalendar className='text-grad  shrink-0 text-[18px]'/>
              <p className='font-bold'>24 Octombire 2026</p>
              
            </div>
          </div>

          <div className='bg-fundal_inp px-3 py-3 rounded-xl border border-bordura'>
            <p className='text-text_secundar text-[15px]'>ESTIMARE LIVRARE</p>
            <div className='flex items-center space-x-3 mt-1.5  '>
              <FiTruck className='text-grad   text-[18px] shrink-0'/>
              <p className='font-bold'>Luni, 26 Oct (09:00 - 17:00)</p>
              
            </div>
          </div>

          <div className='bg-fundal_inp px-3 py-3 rounded-xl border border-bordura'>
            <p className='text-text_secundar text-[15px]'>COD AWB</p>
            <div className='flex items-center space-x-3 mt-1.5 justify-between'>
              <p className='font-bold break-all whitespace-normal'>FAN-984120341</p>
              <MdContentCopy className='text-grad cursor-pointer text-[18px] shrink-0'/>
            </div>
          </div>


        </div>
      </div>

      <div className='mt-6  bg-fundal_card px-6 rounded-xl border justify-center flex flex-col border-bordura py-10'>
        <div className='text-[19px] font-medium flex items-center space-x-3'>
          <RiPulseLine className='shrink-0 text-grad'/>
          <p>Status Livrare In Timp Real</p>
        </div>

        <div className='mt-8 grid grid-cols-4 max-modf4:grid-cols-2 max-modf4:gap-y-3'>
           

          <div className=' text-center '>
            <div className='flex border-b-4 border-green-400 pb-3'>
              <div className='px-3 mx-auto py-3 rounded-full bg-green-400 text-black border border-bordura1'>
                <FaCheck className='shrink-0 text-[22px]'/>
              </div>
            </div>
            <p className='mt-1.5 text-green-400 text-[15px] max-modf1:text-[13px] font-medium'>1. Comanda Plasata</p>
            <p className='text-text_secundar text-[13px] max-modf1:text-[11px]'>24 Oct, 10:42</p>
          </div>

          <div className=' text-center'>
            <div className='flex border-b-4  border-grad pb-3'>
              <div className='px-3 mx-auto py-3 rounded-full bg-grad animate-pulse text-black border border-bordura1'>
                <IoCubeOutline className='shrink-0 text-[22px]'/>
              </div>
            </div>
            <p className='mt-1.5 text-grad text-[15px] max-modf1:text-[13px] font-medium'>2. In Curs de Procesare</p>
            <p className=' text-[13px] max-modf1:text-[11px]'>Se impacheteaza produsele</p>
          </div>

          <div className=' text-center'>
            <div className='flex border-b-4 border-text_secundar/60 pb-3'>
              <div className='px-3 mx-auto py-3 rounded-full bg-gray-400/15 text-gray-400 border border-bordura1'>
                <FiTruck className='shrink-0 text-[22px]'/>
              </div>
            </div>
            <p className='text-gray-400 text-[15px] max-modf1:text-[13px] mt-1.5 font-medium'>3. Predata Curierului</p>
            <p className='text-text_secundar/60 text-[13px] max-modf1:text-[11px]'>Urmeaza Livrarea</p>
          </div>

          <div className=' text-center'>
            <div className='flex border-b-4  border-text_secundar/60 pb-3'>
              <div className='px-3 mx-auto py-3 rounded-full bg-gray-400/15 text-gray-400 border border-bordura1'>
                <CiHome className='shrink-0 text-[22px]'/>
              </div>
            </div>
            <p className='mt-1.5 text-gray-400 text-[15px] max-modf1:text-[13px] font-medium'>4. Livrata La Destinatie</p>
            <p className='text-text_secundar/60 text-[13px] max-modf1:text-[11px]'>Luni, 26 Octombrie</p>
          </div>






        </div>



        <div className='mt-10 grid grid-cols-3 gap-3 max-modf:grid-cols-2 max-modf4:grid-cols-1'>
          <button className='flex items-center space-x-3 border px-3 py-2 justify-center cursor-pointer rounded-xl bg-fundal_inp/60 transition-all duration-300 ease-in-out border-bordura1 hover:bg-fundal_inp font-medium'>
            <FaRegFilePdf className='shrink-0 text-grad'/>
            <p>Descarca Factura PDF</p>
          </button>
          <button className='flex items-center space-x-3 border px-3 py-2 justify-center cursor-pointer rounded-xl bg-fundal_inp/60 transition-all duration-300 ease-in-out border-bordura1 hover:bg-fundal_inp font-medium'>
            <IoLocationOutline className='shrink-0 text-green-400'/>
            <p>Urmareste AWB Curier</p>
          </button>
          <button className='flex items-center space-x-3 border px-3 py-2 justify-center cursor-pointer rounded-xl bg-fundal_inp/60 transition-all duration-300 ease-in-out border-bordura1 hover:bg-fundal_inp font-medium'>
            <FiUser className='shrink-0 text-hovr3'/>
            <p>Vezi in Contul Meu</p>
          </button>
        </div>
      </div>





      <div className='flex max-modf:space-y-3 modf:space-x-3  max-modf:flex-col mt-5'>


        <div className='bg-fundal_card px-3 py-3 rounded-xl w-full border border-bordura1'>

          <div className='flex items-center space-x-3'>
            <BsCart3 className='text-grad text-[22px] shrink-0'/>
            <p className='font-medium text-[22px]'>Produse Comandate (3)</p>
          </div>


          <ul className='mt-6 '>
            {produse.slice(0,3).map(p=>(
              <li key={p.id} className='border-b border-b-bordura mt-3 pb-3 flex items-center space-x-3 justify-between'>
                <div className='flex items-center space-x-3'>
                  <div className='w-25 h-25 rounded-xl shrink-0'>
                    <img  src={p.img} className='w-full object-cover h-full rounded-xl shrink-0' alt="" />
                  </div>
                  <div>
                    <p className='font-bold'>{p.nume}</p>
                    <p className='text-text_secundar text-[14px] line-clamp-2'>{p.info}</p>
                  </div>
                </div>

                <div className='text-end'>
                  <p className='text-text_secundar text-[14px]'>1 x {p.pret} LEI</p>
                  <p className='text-grad font-medium'>{p.pret} LEI</p>
                </div>
              </li>
            ))}
          </ul>
        </div>





        <div className='border border-bordura1 w-75 bg-fundal_card px-3 py-3 rounded-xl  max-modf:w-full top-3 shrink-0'>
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
            <p className='text-text_secundar'>TVA inclus (19%):</p>
            <p className='text-text_secundar'>936.32 LEI</p>
          </div>
          <div className='mt-3 flex items-center space-x-1.5 justify-between text-[14px]'>
            <p className='text-text_secundar'>Voucher:</p>
            <p className='text-text_secundar'>-50 LEI</p>
          </div>

          <div className='mt-6 flex items-center space-x-1.5 justify-between text-[14px] '>
            <div>
              <p className='text-text_principal font-bold'>Total de plata:</p>
              <p className='text-text_secundar text-[12px]'>Toate taxele incluse</p>
            </div>
            <p className='text-hovr3 text-[19px] '>936.32 LEI</p>
          </div>

          
          


          
          <div className='mt-6 flex items-center space-x-1.5'>
            <IoLocationOutline className='shrink-0 text-grad'/>
            <p className='font-medium text-[20px]'>Livrare Si Facturare</p>
          </div>


          <div className='text-[14px] py-3 border-t mt-3 border-t-bordura'>
            <p className='font-bold'>ADRESA LIVRARE</p>
            <p className='mt-1.5'><span className='text-text_secundar'>Nume:</span> Alexandru Popescu</p>
            <p className='mt-1.5'><span className='text-text_secundar'>Adresa:</span> Str. Victoriei nr. 42, Bl. B1, Ap. 12, Sector 1, București, 010061</p>
            <p className='mt-1.5'><span className='text-text_secundar'>Telefon:</span> 0722 123 456</p>
          </div>

          <div className='text-[14px] py-3 border-t  border-t-bordura'>
            <p className='font-bold'>METODA DE LIVRARE</p>
            <p className='mt-1.5'>Livrare La Domiciliu (Fan Courier /DPD) </p>
            <p className='mt-1.5'>Ramburs</p>
            
          </div>

          <div className='text-[14px] py-3 border-t  border-t-bordura'>
            <p className='font-bold'>DATE FACTURARE</p>
            <p className='mt-1.5'><span className='text-text_secundar'>Persoana Fizica:</span> Alexandru Popescu</p>
            <p className='mt-1.5'><span className='text-text_secundar'>Adresa:</span> Str. Victoriei nr. 42, Bl. B1, Ap. 12, Sector 1, București, 010061</p>
            <p className='mt-1.5'><span className='text-text_secundar'>Telefon:</span> 0722 123 456</p>
          </div>

          
          

          



        </div>
      </div>
    </div>
  )
}

export default ComandaPlasata
