import React, { useState } from 'react'
import { PiCubeBold } from "react-icons/pi";
import { IoEyeOutline } from "react-icons/io5";
import { comenzile } from './comenzile';
import { produse } from '../home/produse';
import { useNavigate } from 'react-router-dom';

const ComenzileMele = () => {
  const [tipComanda,setTipComanda] = useState(1);
  const statusComanda = [
              {id:1,nume:"Toate",nr:4},
              {id:2,nume:"In curs",nr:6},
              {id:3,nume:"Livrate",nr:1},
              {id:4,nume:"Anulate",nr:2}
            ];
  const navigate = useNavigate();
  return (
    <div className='max-w-screen-2xl mx-auto px-14   max-modf1:px-10 py-10 max-modf2:px-6'>

      <div className='flex modf4:items-center modf4:space-x-3 modf4:justify-between max-modf4:flex-col max-modf4:items-start max-modf4:space-y-1.5 '>

        <div>
          <div className='flex items-center space-x-3 text-[28px] font-medium'>
            <PiCubeBold className='text-grad shrink-0'/>
            <p className=''>Comenzile Mele</p>
          </div>
          <p className='text-text_secundar text-[14px]'>Gestioneaza, urmareste si vezi detaliile tuturor achizitiilor tale.</p>
        </div>

        <div className='bg-fundal_card px-3 py-1.5 rounded-xl border border-bordura flex space-x-5 shrink-0'>
          <div className='text-center text-[11px]'>
            <p className='text-text_secundar'>TOTAL COMENZI</p>
            <p className='font-bold text-[18px]'>4</p>
          </div>
          <div className='text-center text-[11px]'>
            <p className='text-text_secundar'>IN CURS</p>
            <p className='font-bold text-grad text-[18px]'>2</p>
          </div>
          <div className='text-center text-[11px]'>
            <p className='text-text_secundar'>COMPLETATE</p>
            <p className='font-bold text-hovr3 text-[18px]'>1</p>
          </div>
        </div>

      </div>


      <div className='bg-fundal_card mt-5 px-3 py-3 rounded-xl border border-bordura1'>
        <ul className='flex space-x-3 max-modf2:overflow-x-scroll  max-modf2:scrollbar-none'>
          {
            statusComanda.map(c=>(
              <li onClick={()=>{setTipComanda(c.id)}} className={`cursor-pointer px-3 shrink-0 py-0.5 text-[14px] rounded-xl transition-all duration-300 ease-in-out ${tipComanda===c.id?"bg-grad":"bg-transparent hover:bg-text_secundar/15"}`} key={c.id}>
                <p>{c.nume} ({c.nr})</p>
              </li>
            ))
          }
          
        </ul>
      </div>

      <div className='mt-5 '>
        <ul className='space-y-5'>
          {
            comenzile.map(c=>(
              <li className={`bg-fundal_card px-3 py-3  rounded-xl border border-bordura1`} key={c.id}>
                <div className='flex modf:items-center modf:space-x-3 modf:justify-between max-modf:space-y-1.5 max-modf:flex-col pb-3 border-b border-b-bordura1'>
                  <div className='flex max-modf2:flex-wrap items-center space-x-3'>
                    <p className='font-medium max-modf2:shrink-0'>Comanda {c.numeComanda}</p>
                    <span className={` bg-grad/10 px-3 py-0.5 rounded-xl border max-modf2:shrink-0 border-bordura1 text-[12px] ${c.idStatusComanda===2?"text-grad":c.idStatusComanda===3?"text-green-400":"text-eroare"}`}>{c.statusComanda}</span>
                    <p className='text-[14px] text-text_secundar max-modf2:shrink-0'>Data: {c.data}</p>
                  </div>

                  <div className='text-[14px] flex items-center space-x-1.5 text-text_secundar max-modf2:flex-wrap'>
                    {c.tipLivrare==="curier"?<p className='text-white max-modf2:shrink-0'><span className='text-text_secundar'>Curier</span>: {c.livrator}</p>:c.tipLivrare==="sameday"?<p className='text-white'>d</p>:<p className='text-white'>s</p>}
                    <p className='max-modf2:shrink-0'>&middot;</p>
                    <p className='max-modf2:shrink-0'>Total: <span className='text-grad font-medium'>{c.totalPret} LEI</span></p>
                  </div>
                </div>

                <div className='mt-3 flex max-modf3:flex-col modf3:items-center modf3:space-x-5 modf3:justify-between max-modf3:space-y-3 '>
                  <ul className='flex items-center space-x-3 overflow-x-auto scrollbar-thin pb-3'>
                    {
                      produse.filter(pr=>c.produseId.includes(pr.id)).map(p=>(
                        <li key={p.id} className='bg-fundal_principal shrink-0 w-70 px-1.5 rounded-lg py-1.5 flex items-center space-x-1.5'>
                          <div className='w-10 h-10 shrink-0'>
                            <img className='w-full rounded-xl h-full shrink-0' src={p.img} alt="" />
                          </div>
                          <div className='text-[14px]'>
                            <p className='line-clamp-1'>{p.nume}</p>
                            <p className='text-text_secundar'>1 x {p.pret} LEI</p>
                          </div>
                        </li>
                      ))
                    }
                  </ul>

                  <button onClick={()=>navigate(c.numeComanda)} className='flex items-center space-x-1.5 text-[12.5px] shrink-0 bg-butoane px-3 py-1.5 rounded-xl hover:bg-but_hover cursor-pointer transition-all duration-300 ease-in-out text-black max-modf3:justify-center font-medium'>
                    <IoEyeOutline className='shrink-0 text-[18px]'/>
                    <p>Vezi Detalii Comanda</p>
                  </button>
                </div>
              </li>
            ))
          }
        </ul>
      </div>


    </div>
  )
}

export default ComenzileMele
