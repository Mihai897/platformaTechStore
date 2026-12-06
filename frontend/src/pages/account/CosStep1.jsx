import React, { useState } from 'react'
import { FaArrowLeft, FaMinus, FaPlus, FaRegHeart, FaRegTrashAlt } from 'react-icons/fa';
import { produse } from '../home/produse';
import { IoReload } from 'react-icons/io5';
import { RiShining2Line } from 'react-icons/ri';
import { useNavigate } from 'react-router-dom';

const CosStep1 = () => {
  const [nrProduse,setNrProduse] = useState({});
  const navigate = useNavigate();
  return (
   <div>
    <div className='bg-fundal_card pt-3 rounded-xl w-full border border-bordura1'>

      <div className='flex px-3 items-center justify-between space-x-3'>
        <div className='flex items-center max-modf2:space-y-1 max-modf2:items-start modf2:space-x-3 max-modf2:flex-col'>
          <p className='text-[22px] font-medium'>Produse in cos</p>
          <p className='text-grad bg-grad/10 px-3 text-[14px] border border-bordura1 rounded-xl mt-1'>4 produse</p>
        </div>
        <button className='flex items-center space-x-1.5 shrink-0 text-text_secundar cursor-pointer hover:text-text_principal transition-all duration-300 ease-in-out text-[12.5px]'>
          <FaRegTrashAlt className='shrink-0'/>
          <p>Goleste cosul</p>
        </button>
      </div>


      <ul className='mt-8 px-3 space-y-8'>
        {
          produse.slice(0,4).map(p=>(
            <li key={p.id} className='flex modf3:items-center modf3:space-x-3 max-modf3:flex-col'>
              <div className='flex items-center space-x-3 w-[65%] max-modf3:w-full max-modf5:w-[55%]'>
                <div className='w-21 h-21 shrink-0
                rounded-xl'>
                  <img className='rounded-xl object-cover shrink-0 w-full h-full' src={p.img} alt="" />
                </div>
                <div>
                  <p className='font-bold'>{p.nume}</p>
                  <p className='text-text_secundar text-[12.75px] line-clamp-2'>{p.info}</p>
                  <div className='text-green-400 flex items-center space-x-1.5 text-[12px]'>
                    <div className='w-1.75 h-1.75 animate-pulse bg-green-400 rounded-full'></div>
                    <p>In stoc</p>
                  </div>
                  <p className='text-text_secundar text-[11px]'>Cod produs:</p>
                </div>
              </div>

              <div className='flex items-center space-x-3 justify-between max-modf3:justify-end max-modf3:w-full w-[35%] max-modf5:w-[45%]'>
                <div className='flex items-center  text-text_secundar bg-fundal_inp px-3 py-1  text-[14px] border border-bordura space-x-3'>
                  <button onClick={()=>{
                    setNrProduse(prev=>{
                      const copie = {...prev};
                      
                      if(!copie[p.id]){
                        copie[p.id]=1;
                      } else {
                        copie[p.id]--;
                      }
                      return copie;
                    })
                  }} className='cursor-pointer'>
                    <FaMinus/>
                  </button>
                  <p className='text-text_principal font-medium '>{nrProduse[p.id] ? nrProduse[p.id] : 1}</p>
                  <button onClick={()=>{
                    setNrProduse(prev=>{
                      const copie = {...prev};
                      if(!copie[p.id]) {
                        copie[p.id] = 2;
                      } else {
                        copie[p.id]++;
                      }
                      return copie;
                    })
                  }}  className='cursor-pointer'>
                    <FaPlus/>
                  </button>
                </div>

                <div className='font-bold'>
                  <p className=''>{p.pret} LEI</p>
                </div>

                <div>
                  <FaRegHeart className='shrink-0'/>
                </div>

                <div>
                  <FaRegTrashAlt className='shrink-0'/>
                </div>
                
              </div>
            </li>
            
          ))
        }
        
      </ul>

      <div className='mt-8  px-3 py-5 rounded-b-xl bg-fundal_inp flex max-modf2:flex-col modf2:justify-between'>
        <button onClick={()=>{navigate("/");
          window.scrollTo(0,0);
        }} className='flex cursor-pointer select-none max-modf2:mx-auto hover:text-grad/80 transition-all duration-300 ease-in-out space-x-3 items-center text-grad text-[14px]'>
          <FaArrowLeft/>
          <p>Continua cumparaturile</p>
        </button>

        <div className='flex text-[14px] space-x-1.5 items-center max-modf2:mx-auto'>
          <IoReload className='text-grad '/>
          <p className='text-text_secundar'>Retur simplu si gratuit in 30 de zile</p>
        </div>
      </div>
    </div>

    <div className='bg-fundal_card   rounded-xl w-full border mt-4 px-3 py-3 border-bordura1'>
      <div className='flex items-center space-x-1.5 font-bold text-[19px]'>
        <RiShining2Line className='text-grad'/>
        <p>Produse frecvent cumparate</p>
      </div>

      <ul className='grid grid-cols-3 max-modf5:grid-cols-2 max-modf:grid-cols-3 mt-3 gap-3 max-modf4:grid-cols-2 max-modf2:grid-cols-1'>
        {
          produse.slice(4,7).map(p=>(
            <li key={p.id} className='bg-fundal_inp px-3 py-3 rounded-xl'>
              <div className='rounded-xl'>
                <img className='w-full h-30 rounded-xl' src={p.img} alt="" />
              </div>

              <div className='text-[14px] mt-3'>
                <p className='font-bold'>{p.nume}</p>
                <p className='text-text_secundar line-clamp-2'>{p.info}</p>
                <p className='mt-3 text-grad text-[18px] font-bold'>{p.pret} LEI</p>
              </div>

              <button className='flex items-center space-x-1.5  w-full justify-center border px-3 py-1.5 rounded-xl mt-3 text-[14px] text-grad border-bordura1 cursor-pointer select-none hover:bg-grad/10 transition-all duration-300 ease-in-out'>
                <FaPlus/>
                <p>Adauga in cos</p>
              </button>
            </li>
          ))
        }
      </ul>
      
    </div>
  </div>
  )
}

export default CosStep1
