import React from 'react'
import { GrSettingsOption } from 'react-icons/gr'
import { FaPlus } from "react-icons/fa6";
import { RxHamburgerMenu } from "react-icons/rx";
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { IoFolderOutline } from "react-icons/io5";
import { FiShoppingBag } from "react-icons/fi";
import { FiUserPlus } from "react-icons/fi";
import { HiOutlineExclamation } from "react-icons/hi";
import { RiPulseLine } from "react-icons/ri";
import { BsPatchExclamation } from "react-icons/bs";
import { MdArrowRightAlt } from "react-icons/md";


const AdminTablouDeComanda = () => {
  const {showSideBar,setShowSideBar} = useOutletContext();
  return (
    <div className={`pb-6`}>
      <div className={`fixed top-0 left-0 right-0 flex space-x-4 modf:px-4 items-center border-b border-b-bordura  max-modf:px-4 bg-fundal_principal z-10`}>
        
        {showSideBar===false && (<button onClick={()=>{
          setShowSideBar(!showSideBar);
          document.body.classList.add("overflow-hidden");
        }} 
        className='modf:hidden cursor-pointer px-2 border border-bordura1 py-2 bg-grad/15 rounded-lg hover:text-grad transition-all duration-300 ease-in-out text-[19px]'>
          <RxHamburgerMenu className='shrink-0'/>
        </button>)}

        <div className='w-full modf:ml-66 py-3  modf:px-4 '>
          <div>
            <p className='font-bold text-[19px]'>Tablou de Comanda</p>
            <p className='text-[14px] text-text_secundar'>Monitorizare in timp real a vanzarilor, stocurilor si comenzilor TechStore.</p>
          </div>

          
        </div>
      </div>


      <div className={`mt-19 px-4 modf:ml-70`}>

        
        <ul className='grid pt-6  grid-cols-4 gap-3  max-modf5:grid-cols-2 max-modf2:grid-cols-1'>

          <li className='border border-bordura1 px-3 py-3 rounded-xl bg-fundal_card'>
            <div className='flex items-center space-x-3 justify-between'>
              <div>
                <p className='text-text_secundar text-[14px] font-medium'>Venituri Luna Curenta</p>
                <p className='font-bold text-[19px]'>348.930 Lei</p>
              </div>
              <div className='shrink-0 px-2 py-2 rounded-xl bg-grad/15 border border-bordura1 text-grad text-[19px]'>
                <IoFolderOutline className='shrink-0'/>
              </div>
            </div>

            <p className='text-[14px] text-green-400 font-bold'>+19% <span className='font-normal text-text_secundar'>fata de luna trecuta</span></p>
          </li>


          <li className='border border-bordura1 px-3 py-3 rounded-xl bg-fundal_card'>
            <div className='flex items-center space-x-3 justify-between'>
              <div>
                <p className='text-text_secundar text-[14px] font-medium'>Comenzi Active</p>
                <p className='font-bold text-[19px]'>41 comenzi</p>
              </div>
              <div className='shrink-0 px-2 py-2 rounded-xl bg-purple-400/15 border border-bordura1 text-purple-400 text-[19px]'>
                <FiShoppingBag className='shrink-0'/>
              </div>
            </div>

            <p className='text-[14px] text-grad font-medium'>3 noi neprocesate</p>
          </li>



          <li className='border border-bordura1 px-3 py-3 rounded-xl bg-fundal_card'>
            <div className='flex items-center space-x-3 justify-between'>
              <div>
                <p className='text-text_secundar text-[14px] font-medium'>Clienti Inregistrati</p>
                <p className='font-bold text-[19px]'>4.815</p>
              </div>
              <div className='shrink-0 px-2 py-2 rounded-xl bg-green-400/15 border border-bordura1 text-green-400 text-[19px]'>
                <FiUserPlus className='shrink-0'/>
              </div>
            </div>

            <p className='text-[14px] text-green-400 font-medium'>+16 luna aceast</p>
          </li>



          <li className='border border-bordura1 px-3 py-3 rounded-xl bg-fundal_card'>
            <div className='flex items-center space-x-3 justify-between'>
              <div>
                <p className='text-text_secundar text-[14px] font-medium'>Alerte Stoc</p>
                <p className='font-bold text-red-400 text-[19px]'>3 produse</p>
              </div>
              <div className='shrink-0 px-2 py-2 rounded-xl bg-red-300/8 border border-bordura1 text-red-400 text-[19px]'>
                <HiOutlineExclamation className='shrink-0'/>
              </div>
            </div>

            <p className='text-[14px] text-orange-400 font-medium'>Necesita reaprovizionare</p>
          </li>



        </ul>


        <div className='mt-5 flex max-modf5:flex-col max-modf5:space-y-3 modf5:space-x-3'>



          <div className={`w-[67%] max-modf5:w-full border bg-fundal_card border-bordura1 px-3 py-3 rounded-xl`}>
            <div className='flex modf2:items-center modf2:space-x-3 modf2:justify-between max-modf2:flex-col max-modf2:space-y-1.5 max-modf2:items-start '>
              <div>
                <div className='flex items-center space-x-1.5'>
                  <RiPulseLine className='shrink-0 text-grad'/>
                  <p className='font-bold text-[15px]'>Dinamica Vanzarilor (Ultimele 7 zile)</p>
                </div>
                <p className='text-[13px] text-text_secundar font-medium'>Volum zilnica incasat (RON) si numar de comenzi finalizate</p>
              </div>

              <div className='text-[12px] text-grad bg-grad/15 px-3 font-medium py-0.5 rounded-xl border border-bordura1 shrink-0'>
                <p>Total 7 zile: 114.450 Lei</p>
              </div>
            </div>

            <div>
              s
            </div>
          </div>




          <div className={`w-[33%] max-modf5:w-full border bg-fundal_card border-bordura1 px-3 py-3 rounded-xl`}>
            <div>
              <div className='text-[15px] font-bold flex items-center space-x-1.5'>
                <BsPatchExclamation className='shrink-0 text-red-400'/>
                <p>Stock Critic & Epuizat</p>
              </div>
              <p className='text-[13px] text-text_secundar font-medium'>Produse sub pragul minim de 5 unitati</p>
            </div>

            <ul className='grid grid-cols-1 gap-1.75 mt-3'>
              <li className='flex items-center space-x-3 text-[13px] justify-between px-3 py-1.5 border border-bordura1 rounded-xl'>
                <div className=''>
                  <p className='line-clamp-1 font-bold'>Monitor Gaming OLED ASUS ROGSDD</p>
                  <p className='text-text_secundar'>PG4AQON</p>
                </div>

                <div className='text-orange-400 bg-orange-400/15 px-3 py-0.5 shrink-0 rounded-xl border border-bordura1 text-[12px] font-bold'>
                  <p>3 buc</p>
                </div>
              </li>


              <li className='flex items-center space-x-3 text-[13px] justify-between px-3 py-1.5 border border-bordura1 rounded-xl'>
                <div className=''>
                  <p className='line-clamp-1 font-bold'>Placa Video NVIDIA GEFORCE RTX</p>
                  <p className='text-text_secundar'>GPU-04059-OC</p>
                </div>

                <div className='text-orange-400 bg-orange-400/15 px-3 py-0.5 shrink-0 rounded-xl border border-bordura1 text-[12px] font-bold'>
                  <p>1 buc</p>
                </div>
              </li>



              <li className='flex items-center space-x-3 text-[13px] justify-between px-3 py-1.5 border border-bordura1 rounded-xl'>
                <div className=''>
                  <p className='line-clamp-1 font-bold'>Camera Mirrorless Sony Alphoa</p>
                  <p className='text-text_secundar'>SONY-A7MP</p>
                </div>

                <div className='text-red-400 bg-orange-400/15 px-3 py-0.5 shrink-0 rounded-xl border border-bordura1 text-[12px] font-bold'>
                  <p>Epuizat</p>
                </div>
              </li>
            </ul>


            <button className='text-[13px] text-grad mt-8 px-3 py-1.5 flex justify-center w-full bg-grad/15 border border-bordura1 rounded-xl font-bold hover:bg-grad/30 transition-all duration-300 ease-in-out cursor-pointer'>
              <p>Gestioneaza tot inventarul</p>
            </button>
          </div>
        </div>



      </div>

      <div className='modf:ml-70  px-4 mt-6 '>
        <div className='border border-bordura1   rounded-xl bg-fundal_card'>
          <div className='flex items-center space-x-3 px-3 py-4 justify-between'>
            <p className='font-bold'>Ultimele Comenzi Plasate</p>
            <button className='flex items-center space-x-1.5 text-grad hover:text-grad/80 transition-all duration-300 ease-in-out cursor-pointer text-[14px]  '>
              <p>Vezi toate Comenzile</p>
              <MdArrowRightAlt className='mt-0.5 shrink-0'/>
            </button>
          </div>



          <div className='overflow-x-auto scrollbar-thin min-w-0 '>
            <ul className='min-w-max w-full'>
              <li className='border-t border-t-bordura1 px-3 py-3 bg-fundal_principal text-[14px] flex text-text_secundar font-medium pr-3'>
                <div className='shrink-0 max-modf:w-33 max-modf5:w-25 modf5:w-[15%]'><p>ID COMANDA</p></div>
                <div className='shrink-0 max-modf:w-57 max-modf5:w-49 modf5:w-[25%]'><p>CLIENT</p></div>
                <div className='shrink-0 max-modf:w-45 max-modf5:w-36 modf5:w-[20%]'><p>DATA</p></div>
                <div className='shrink-0 max-modf:w-37 max-modf5:w-30 modf5:w-[12.5%]'><p>TOTAL</p></div>
                <div className='shrink-0 max-modf5:w-25 modf5:w-[17.5%]'><p>STATUS</p></div>
                <div className='shrink-0 max-modf5:w-24 text-end modf5:w-[10%]'><p>ACTIUNE</p></div>
              </li>

              {/* lista comenzilor  */}

              <li className='border-t border-t-bordura1 px-3 py-3  text-[14px] flex text-text_secundar font-medium  items-center '>
                <div className='shrink-0 text-grad font-bold max-modf:w-33 max-modf5:w-25 modf5:w-[15%]'><p>TS-9045</p></div>
                <div className='shrink-0 text-white max-modf:w-57 max-modf5:w-49 modf5:w-[25%]'><p>Mihai Dumitrescu</p></div>
                <div className='shrink-0 max-modf:w-45 max-modf5:w-39 modf5:w-[20%]'><p>08 Dec 2026, 13:15</p></div>
                <div className='shrink-0 text-white max-modf5:w-30 modf5:w-[12.5%] max-modf:w-37'><p>8.599.99 Lei</p></div>
                <div className='shrink-0 max-modf5:w-25  modf5:w-[17.5%]  flex items-start'><p className='bg-grad/15 text-grad rounded-lg border border-bordura1 px-3 py-0.5'>Noua</p></div>
                <div className='shrink-0 justify-end modf5:w-[10%] flex items-start  max-modf5:w-24'>
                  <button className='bg-grad/15 px-3 py-0.5 rounded-lg border border-bordura1 text-white hover:bg-grad/50 cursor-pointer  transition-all duration-300 ease-in-out'>
                    <p>Gestioneaza</p>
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

export default AdminTablouDeComanda
