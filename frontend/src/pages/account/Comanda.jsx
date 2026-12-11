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
import { FaCheck } from "react-icons/fa6";
import { produse } from '../home/produse';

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
        <div className='flex modf:items-center modf:space-x-3 modf:justify-between max-modf:flex-col max-modf:space-y-3'>
          <div>
            <div className='flex items-center space-x-3 max-modf2:flex-wrap'>
              <p className='text-[24px] font-bold shrink-0'>Comanada {comanda.numeComanda}</p>
              <div className='flex items-center space-x-1.5 bg-grad/15 px-3 border border-bordura1 py-0.5 rounded-xl text-[14px] shrink-0'>
                <div className='w-3 h-3 bg-grad rounded-full animate-pulse shrink-0'></div>
                <span className='shrink-0'>{comanda.statusComanda}</span>
              </div>
            </div>

            <div className='flex items-center space-x-3 text-[14px] mt-1.5 text-text_secundar max-modf1:flex-wrap'>
              <p className='shrink-0'>Plasata pe: <span className='text-white font-bold'>{comanda.data}</span></p>
              <p className='shrink-0'>&middot;</p>
              <p className='shrink-0'>Total: <span className='text-grad font-bold'>{comanda.totalPret} LEI</span></p>
              <p className='shrink-0'>&middot;</p>
              <p className='shrink-0'>{comanda.produseId.length} Produse</p>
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


        <div className='flex modf4:items-center modf4:space-x-3 modf4:justify-between max-modf4:flex-col mt-6 pt-3 border-t border-t-bordura1 '>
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



      <div className='bg-fundal_card px-3 pt-3 rounded-xl border border-bordura1 mt-6'>
        <div className='flex items-center space-x-2'>
          <RiPulseLine className='text-[23px] text-grad shrink-0'/>
          <p className='text-[20px] font-medium tracking-wide'>Stadiul Livrarii In Timp Real</p>
        </div>


        <div className='grid grid-cols-5 mt-6 max-modf4:grid-cols-1 max-modf4:gap-3'>

          <div className='flex modf4:flex-col  modf4:items-center modf4:text-center modf4:space-y-3 max-modf4:space-x-3'>

            <div className='shrink-0 bg-green-400 text-black px-3 py-3 rounded-full text-[19px]'>
              <FaCheck className='shrink-0'/>
            </div>
            <div>
              <p className='text-[14px] font-medium'>Comanda Plasata</p>
              <p className='text-[12px] text-text_secundar'>18 Oct, 11:30</p>
            </div>
          </div>

          <div className='flex modf4:flex-col  modf4:items-center modf4:text-center modf4:space-y-3 max-modf4:space-x-3'>

            <div className='shrink-0 bg-green-400 text-black px-3 py-3 rounded-full text-[19px]'>
              <IoCubeOutline className='shrink-0'/>
            </div>
            <div>
              <p className='text-[14px] font-medium'>In curs de procesare</p>
              <p className='text-[12px] text-text_secundar'>18 Oct, 16:40</p>
            </div>
          </div>

          <div className='flex modf4:flex-col  modf4:items-center modf4:text-center modf4:space-y-3 max-modf4:space-x-3'>

            <div className='shrink-0 bg-green-400 text-black px-3 py-3 rounded-full text-[19px]'>
              <FiTruck className='shrink-0'/>
            </div>
            <div>
              <p className='text-[14px] font-medium'>Predata Curierului</p>
              <p className='text-[12px] text-text_secundar'>19 Oct, 08:30</p>
            </div>
          </div>

          <div className='flex modf4:flex-col  modf4:items-center modf4:text-center modf4:space-y-3 max-modf4:space-x-3'>

            <div className='shrink-0 bg-grad animate-pulse text-black px-3 py-3 rounded-full text-[19px]'>
              <FiClock className='shrink-0'/>
            </div>
            <div>
              <p className='text-[14px] text-grad font-medium'>In curs de Livrare</p>
              <p className='text-[12px] text-text_secundar'>Extimat 25 Oct</p>
            </div>
          </div>

          <div className='flex modf4:flex-col  modf4:items-center modf4:text-center modf4:space-y-3 max-modf4:space-x-3'>

            <div className='shrink-0 bg-gray-400/10 text-gray-400/30 px-3 py-3 rounded-full text-[19px]'>
              <FiClock className='shrink-0'/>
            </div>
            <div>
              <p className='text-[14px] text-text_secundar/50 font-medium'>Livrata</p>
              <p className='text-[12px] text-text_secundar/50'>Extimat 25 Oct</p>
            </div>
          </div>



        </div>


        <div className='mt-6 flex max-modf1:space-y-5  modf1:space-x-3 max-modf1:flex-col '>

          <div className='modf1:w-1/2 border  px-6 py-6 rounded-xl border-bordura1 bg-fundal_inp'>
            <div className='flex items-center space-x-2'>
              <IoLocationOutline className='text-[23px] text-grad shrink-0'/>
              <p className='text-[17px] font-medium tracking-wide'>Adresa & Destiantie Livrare</p>
            </div>

            <div className='flex items-center mt-3 border px-3 py-3 border-grad/30 rounded-xl bg-fundal_card space-x-3'>
              <div className='bg-grad/15 px-3 py-3 rounded-xl text-grad text-[22px]'>
                <IoCubeOutline className='shrink-0'/>
              </div>
              <div>
                <p className='font-medium'>Livrare La Domiciliu</p>
                <p className='text-[14px] text-text_secundar'>Str. Principala nr. 543, Bistrita, Mehedinti</p>
              </div>
            </div>
          </div>


          
          <div className='modf1:w-1/2 border  px-6 py-6 rounded-xl border-bordura1 bg-fundal_inp'>
            <div className='flex items-center space-x-2'>
              <CiCreditCard1 className='text-[23px] text-hovr3 shrink-0'/>
              <p className='text-[17px] font-medium tracking-wide'>Metoda De Plata</p>
            </div>

            <div className='flex items-center mt-3 border px-3 py-3 border-grad/30 rounded-xl bg-fundal_card space-x-3'>
              <div className='bg-grad/15 px-3 py-3 rounded-xl text-hovr3 text-[22px]'>
                <CiCreditCard1 className='shrink-0'/>
              </div>
              <div>
                <p className='font-medium'>Plata La Livrare </p>
                <p className='text-[14px] text-text_secundar'>Ramburs</p>
              </div>
            </div>
          </div>


          
          

          
        </div>


        <div className='flex items-center mt-6 space-x-2'>
          <BsCart3 className='text-[23px] text-grad shrink-0'/>
          <p className='text-[20px] font-medium tracking-wide'>Produse Comandate ({comanda.produseId.length})</p>
        </div>


        <ul className='mt-6'>
          {
            produse.filter(pr=>comanda.produseId.includes(pr.id)).map(p=>(
              <li key={p.id} className='border-t py-6 border-t-bordura1 flex max-modf4:space-y-5 modf4:items-center modf4:justify-between space-x-5 max-modf4:flex-col'>
                <div className='flex items-center space-x-3'>
                  <div className='w-23 h-19 shrink-0'>
                    <img className='rounded-2xl object-cover shrink-0 w-full h-full' src={p.img} alt="" />
                  </div>
                  <div>
                    <p className='font-medium'>{p.nume}</p>
                    <p className='text-[14px] text-text_secundar  line-clamp-2'>{p.info}</p>
                  </div>
                </div>

                <div className='flex items-center space-x-3 modf4:shrink-0 max-modf4:justify-between'>
                  <div className=' text-[14px] text-end max-modf4:text-start'>
                    <p>1 x {p.pret} LEI</p>
                    <p className='text-[16px] text-grad font-bold'>{p.pret} LEI</p>
                  </div>
                  <div className='flex items-center space-x-3'>
                    <button className='px-1.5 py-1.5 rounded-lg cursor-pointer text-text_secundar border border-bordura1 hover:bg-text_secundar/30 transition-all duration-300 ease-in-out shrink-0 bg-text_secundar/15'>
                      <TfiReload className='shrink-0 scale-x-[-1]'/>
                    </button>
                    <button className='px-1.5 py-1.5 rounded-lg cursor-pointer text-text_secundar border border-bordura1 hover:bg-text_secundar/30 transition-all duration-300 ease-in-out bg-text_secundar/15 shrink-0'>
                      <CiStar className='shrink-0'/>
                    </button>
                  </div>
                </div>
              </li>
            ))
          }
        </ul>










      </div>

    </div>
  )
}

export default Comanda
