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

const AdminCatalog = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();
  const [showCategorii,setShowCategorii] = useState(false);
  const [showStatus,setShowStatus] = useState(false);
  return (
    <div className='mb-6'>
      <div className={`fixed top-0 left-0 right-0 flex space-x-4 modf:px-4 items-center border-b border-b-bordura  max-modf:px-4 bg-fundal_principal z-10`}>
        
        {showSideBar===false && (<button onClick={()=>{
          setShowSideBar(!showSideBar);
        }} 
        className='modf:hidden cursor-pointer px-2 border border-bordura1 py-2 bg-grad/15 rounded-lg hover:text-grad transition-all duration-300 ease-in-out text-[19px]'>
          <RxHamburgerMenu className='shrink-0'/>
        </button>)}

        <div className='w-full modf:ml-66 py-3  modf:px-4 '>
          <div>
            <p className='font-bold text-[19px]'>Catalog Produse</p>
            <p className='text-[14px] text-text_secundar'>Administrarea produselor pentru toate categoriile.</p>
          </div>

          
        </div>
      </div>


      <div className={`mt-25 px-4 modf:ml-70`}>
        <div className='border px-3 pb-3 rounded-xl border-bordura1 bg-fundal_card text-[12.5px] flex modf2:items-end space-x-3 modf3:justify-between max-modf3:flex-col'>
          <div className='flex modf2:items-center modf2:space-x-3 modf2:flex-wrap max-modf2:flex-col max-modf2:w-full'>
            <div className='relative mt-3 text-text_placeholder'>
              <input className='border pr-3 pl-8 py-1 rounded-lg outline-0 focus:ring-1 focus:ring-grad transition-all duration-300 ease-in-out bg-fundal_inp border-bordura1 w-80 max-modf2:w-full placeholder:text-text_placeholder' placeholder='Cauda dupa nume produs sau cod' type="text" name="" id="" />
              <FiSearch className='shrink-0 text-[16px] top-1/2 -translate-y-1/2 absolute left-3'/>
            </div>

            <div className='relative mt-3 max-modf2:w-full'>
              <button
              onClick={()=>{setShowCategorii(!showCategorii);}}
              className={`flex items-center border w-50 max-modf2:w-full justify-between px-3 py-1  border-bordura1 bg-fundal_principal cursor-pointer space-x-3 ${showCategorii===false?"rounded-lg":"rounded-t-lg"}`}>
                <p>Toate Categoriile</p>
                {showCategorii===false?<IoIosArrowDown/>:<IoIosArrowUp/>}
              </button>

              <ul className={`absolute border w-full transition-all duration-300 ease-in-out overflow-hidden overflow-y-auto scrollbar-none border-bordura1  bg-fundal_principal rounded-b-lg ${showCategorii===false?"max-h-0 opacity-0":"max-h-100 opacity-100 z-20"}`}>
                <li className='cursor-pointer px-3 py-1 hover:bg-fundal_card transition-all duration-300 ease-in-out ' key={"toate"}>
                  <p>Toate Categoriile</p>
                </li>
                {
                  categorii_produse.map(c=>(
                    <li className='cursor-pointer px-3 py-1 hover:bg-fundal_card transition-all duration-300 ease-in-out ' key={c.id_categorie}>
                      <p>{c.nume_categorie}</p>
                    </li>
                  ))
                }
              </ul>
            </div>

            
            <div className='relative mt-3 max-modf2:w-full'>
              <button
              onClick={()=>{setShowStatus(!showStatus);}}
              className={`flex items-center border w-40 max-modf2:w-full justify-between px-3 py-1  border-bordura1 bg-fundal_principal cursor-pointer space-x-3 ${showStatus===false?"rounded-lg":"rounded-t-lg"}`}>
                <p>Orice status stoc</p>
                {showStatus===false?<IoIosArrowDown/>:<IoIosArrowUp/>}
              </button>

              <ul className={`absolute border w-full transition-all duration-300 ease-in-out overflow-hidden overflow-y-auto scrollbar-none border-bordura1  bg-fundal_principal rounded-b-lg ${showStatus===false?"max-h-0 opacity-0":"max-h-100 opacity-100 z-10"}`}>
                {
                  [
                    {id:1,nume:"Orice status stoc"},
                    {id:2,nume:"In stoc (>5)"},
                    {id:3,nume:"Stoc critic (1-5)"},
                    {id:4,nume:"Stoc epuizat (0)"}
                  ].map(c=>(
                    <li className='cursor-pointer px-3 py-1 hover:bg-fundal_card transition-all duration-300 ease-in-out ' key={c.id}>
                      <p>{c.nume}</p>
                    </li>
                  ))
                }
              </ul>
            </div>

            
          </div>


          <div className='shrink-0 mt-3'>
            <button className='flex items-center space-x-1.5 text-black font-bold bg-butoane px-3 py-1 rounded-lg hover:bg-but_hover shrink-0 cursor-pointer transition-all duration-300 ease-in-out'>
              <FiPlusCircle className='shrink-0 text-[17px] transition-all duration-300 ease-in-out'/>
              <p>Adauga Produs in Catalog</p>
            </button>
          </div>
        </div>
      </div>


      <div className='modf:ml-70  px-4 mt-6 '>
        <div className='border border-bordura1   rounded-xl bg-fundal_card'>
          



          <div className='overflow-x-auto scrollbar-thin min-w-0 '>
            <ul className='min-w-max w-full'>
              <li className=' rounded-t-xl px-3 py-3 bg-fundal_principal text-[14px] flex text-text_secundar font-medium pr-3'>
                <div className='shrink-0 max-modf:w-71 max-modf5:w-55 modf5:w-[35%]'><p>PRODUS</p></div>
                <div className='shrink-0 max-modf:w-57 max-modf5:w-49 modf5:w-[25%]'><p>CATEGORIE/SUBCATEGORIE</p></div>
                <div className='shrink-0 max-modf:w-31 max-modf5:w-30 modf5:w-[15%]'><p>PRET VANZARE</p></div>
                <div className='shrink-0 max-modf:w-37 max-modf5:w-31.5 modf5:w-[15%]'><p>STOC</p></div>
               
                <div className='shrink-0 max-modf5:w-24 text-end modf5:w-[10%]'><p>ACTIUNI</p></div>
              </li>

              {/* lista comenzilor  */}

              <li className='border-t border-t-bordura1 px-3 py-3  text-[14px] flex text-text_secundar font-medium  items-center '>
                <div className='shrink-0  font-medium max-modf:w-71 max-modf5:w-55 modf5:w-[35%]'>
                  <p className='text-white pr-1.5'>Laptop Gaming ASUS ROG Strix G16 i9-14900HX RTX 4070</p>
                  <p>COD: Rog-304i1s</p>
                </div>
                <div className='shrink-0 text-white max-modf:w-57 max-modf5:w-49 modf5:w-[25%]'>
                  <p className='text-grad'>Laptop & PC</p>
                  <p className='text-text_secundar'>Laptopuri Gaming</p>
                </div>
                <div className='shrink-0 text-white max-modf5:w-30 modf5:w-[15%] max-modf:w-31'>
                  <p>8.599,99 Lei</p>
                  <p className='font-normal text-text_secundar line-through text-[12px]'>10.499,99 Lei</p>
                </div>
                <div className='shrink-0 max-modf5:w-31.5 max-modf:w-37  modf5:w-[15%]  flex items-start'><p className='bg-orange-400/15 text-orange-400 rounded-lg border border-bordura px-3 py-0.5'>3 buc (Critic)</p></div>

                <div className='shrink-0 justify-end modf5:w-[10%] flex items-start  space-x-3 max-modf5:w-24'>
                  <button className='bg-grad/15 px-2 py-2 rounded-lg border border-bordura1 text-white hover:bg-grad/50 cursor-pointer  transition-all duration-300 ease-in-out'>
                    <GoPencil className='shrink-0'/>
                  </button>
                  <button className='bg-grad/15 px-2 py-2 rounded-lg border border-bordura1 text-white hover:bg-grad/50 cursor-pointer  transition-all duration-300 ease-in-out'>
                    <FaRegTrashCan className='shrink-0'/>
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

export default AdminCatalog
