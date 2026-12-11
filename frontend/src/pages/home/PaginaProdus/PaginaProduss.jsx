import React, { useState } from 'react'
import { produse } from '../produse'
import { FaStar } from "react-icons/fa";
import { LuMessageCircleQuestion } from "react-icons/lu";
import { AiOutlineExpandAlt } from "react-icons/ai";
import { FiMaximize2 } from "react-icons/fi";
import { SlSettings } from "react-icons/sl";
import { FaRegCheckCircle } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa6";
import { FaRegCreditCard } from "react-icons/fa6";
import { FiTruck } from "react-icons/fi";
import { LiaWarehouseSolid } from "react-icons/lia";
import { GrCart } from "react-icons/gr";
import { FaRegHeart } from "react-icons/fa";
import { IoReload } from "react-icons/io5";
import { IoShieldOutline } from "react-icons/io5";
import { FaRegFileLines } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { LuSlidersHorizontal } from "react-icons/lu";
import { FaRegPenToSquare } from "react-icons/fa6";
import { MdOutlineSubdirectoryArrowRight } from "react-icons/md";
import { AiOutlineLike } from "react-icons/ai";
import { AiOutlineDislike } from "react-icons/ai";
import { PiStarFourBold } from "react-icons/pi";
import { IoClose } from "react-icons/io5";

const PaginaProduss = () => {
  const [selectImg,setSelectImg] = useState(0);
  const [showImg,setShowImg] = useState(false);
  const [selectComponenta1,setSelectComponenta1] = useState(1);
  const [selectComponenta2,setSelectComponenta2] = useState(1);
  const [showSort,setShowSort] = useState(false);
  return (
    <div className='max-w-screen-2xl mx-auto px-14   max-modf1:px-10 py-5 max-modf2:px-6'>
      <div className='flex justify-end'>
        <p className='text-[12px] font-bold '><span className='text-text_secundar text-[12px]'>Cod produs:</span> ROG-GE143IR-N48892</p>
      </div>

      <p className='text-[32px] mt-1.5 font-bold'>{produse[0].nume}, {produse[0].info}</p>

      <div className='mt-2 flex items-center space-x-2 text-[15px]'>
        <div>
          <ul className='flex items-center space-x-1'>
            {
              [1,2,3,4,5].map(star=>(
                <li className={`${Math.round(produse[0].rating)>=star?"text-yellow-400":"text-text_secundar"}`}>
                  <FaStar className='shirnk-0'/>
                </li>
              ))
            }
          </ul>
        </div>
        <div className='flex items-center space-x-2'>
          <p className='font-bold'>{produse[0].rating}</p>
          <p className='text-text_secundar'>({produse[0].nr_recenzii} recenzii)</p>
        </div>
      </div>




      <div className='flex space-x-3 max-modf:flex-col mt-4 border-t border-t-bordura pt-4 max-modf:space-y-3 items-start'>


        <div className='w-[45%] max-modf:w-full border border-bordura1 px-6 py-6 rounded-lg bg-fundal_card'>
          <div className='relative'>
            <button onClick={()=>{setShowImg(true); document.body.classList.add("overflow-hidden")}} className='w-full overflow-hidden rounded-xl relative'>
              <img className='w-full rounded-xl h-65 shrink-0 hover:scale-110 overflow-hidden transition-all duration-300 ease-in-out cursor-zoom-in' src={produse[selectImg].img} alt="" />
            </button>

            <button onClick={()=>{setShowImg(true); document.body.classList.add("overflow-hidden")}} className='absolute bg-black transition-all duration-300 ease-in-out -top-4 cursor-pointer -right-3 border border-bordura1  px-3 py-3 rounded-xl text-[18px] hover:bg-fundal_card'>
              <FiMaximize2 />
            </button>
          </div>
          <ul className='mt-3 grid grid-cols-4 gap-3'>
            <li key={1} onClick={()=>setSelectImg(0)} className={`cursor-pointer rounded-xl relative`}>
              <img className={`w-full h-25 rounded-xl  shrink-0 ${selectImg===1?"border-3 border-grad":"border-none"}`} src={produse[0].img} alt="" />
              <div className={`${selectImg===1?"bg-transparent":"bg-black/30"} hover:bg-transparent transition-all duration-300 ease-in-out absolute w-full h-full  top-0 rounded-xl`}></div>
            </li>
            
            
            <li key={2} onClick={()=>setSelectImg(2)} className={`cursor-pointer rounded-xl relative`}>
              <img className={`w-full h-25 rounded-xl  shrink-0 border-3 border-grad ${selectImg===2?"border-3 border-grad":"border-none"}`} src={produse[2].img} alt="" />
              <div className={`${selectImg===2?"bg-transparent":"bg-black/30"} hover:bg-transparent transition-all duration-300 ease-in-out absolute w-full h-full  top-0 rounded-xl`}></div>
            </li>
            
            
            <li key={3} onClick={()=>setSelectImg(3)} className={`cursor-pointer rounded-xl relative`}>
              <img className={`w-full h-25 rounded-xl  shrink-0 border-3 border-grad ${selectImg===3?"border-3 border-grad":"border-none"}`} src={produse[3].img} alt="" />
              <div className={`${selectImg===3?"bg-transparent":"bg-black/30"} hover:bg-transparent transition-all duration-300 ease-in-out absolute w-full h-full  top-0 rounded-xl`}></div>
            </li>
            
            
            <li key={4} onClick={()=>setSelectImg(4)} className={`cursor-pointer rounded-xl relative`}>
              <img className={`w-full h-25 rounded-xl  shrink-0 border-3 border-grad ${selectImg===4?"border-3 border-grad":"border-none"}`} src={produse[4].img} alt="" />
              <div className={`${selectImg===4?"bg-transparent":"bg-black/30"} hover:bg-transparent transition-all duration-300 ease-in-out absolute w-full h-full  top-0 rounded-xl`}></div>
            </li>
            
            
          </ul>

          {
            showImg === true && (
              <div className='fixed top-0 bottom-0  left-0 right-0 bg-black/80'>
                <div className='items-center justify-center px-6 py-6 h-[90%] relative flex '>
                  <img className='mt-10 px-6 py-6 border w-190 rounded-xl h-110 bg-fundal_card border-bordura1' src={produse[selectImg].img} alt="" />
                  <button onClick={()=>{setShowImg(false); document.body.classList.remove("overflow-hidden")}} className='absolute top-3 right-3  px-3 py-3 rounded-full text-[22px] bg-fundal_card border border-bordura1 hover:bg-grad transition-all duration-300 ease-in-out cursor-pointer'>
                    <IoClose />
                  </button>
                </div>
              </div>
            )
          }
        </div>



        <div className='w-[30%] max-modf:w-full border border-bordura1 px-3 py-3 rounded-lg bg-fundal_card text-[14px]'>
          <p className='text-text_secundar font-medium'>Memorie RAM & Stocare:</p>

          <ul className='mt-1.5  grid-cols-2 gap-3'>
            
            <li key={1} onClick={()=>{setSelectComponenta1(1);}} className={`${selectComponenta1===1?"border-grad bg-grad/10":"bg-fundal_inp border-bordura1"} px-3 py-1.5 rounded-xl border cursor-pointer`}>
              <p className='font-bold'>32 GB / 1TB SSD</p>
              <p className='text-grad'>In stoc</p>
            </li>

            <li key={2} onClick={()=>{setSelectComponenta1(2)}} className={`${selectComponenta1===2?"border-grad bg-grad/10":"bg-fundal_inp border-bordura1"} px-3 py-1.5 rounded-xl border cursor-pointer`}>
              <p className='font-bold'>64GB / 2 TB SSD</p>
              <p className='text-grad'>In stoc</p>
            </li>
          </ul>


          <p className='mt-1.5 text-text_secundar font-medium'>Placa Video Dedicata:</p>

          <ul className='mt-1.5 grid max-modf:grid-cols-1 grid-cols-2 gap-3'>
            
            <li key={1} onClick={()=>{setSelectComponenta2(1);}} className={`${selectComponenta2===1?"border-grad bg-grad/10":"bg-fundal_inp border-bordura1"} px-3 py-1.5 rounded-xl border cursor-pointer`}>
              <p className='font-bold'>RTX 4070 8GB</p>
              <p className='text-grad'>In stoc</p>
            </li>

            <li key={2} onClick={()=>{setSelectComponenta2(2)}} className={`${selectComponenta2===2?"border-grad bg-grad/10":"bg-fundal_inp border-bordura1"} px-3 py-1.5 rounded-xl border cursor-pointer`}>
              <p className='font-bold'>RTX 4080 12GB</p>
              <p className='text-grad'>In stoc</p>
            </li>
          </ul>

          <div className='mt-4'>
            <div className='flex items-center space-x-1.5 text-text_secundar font-medium'>
              <PiStarFourBold className='shrink-0 text-grad'/>
              <p>CARACTERISTICI PRINCIPALE</p>
            </div>

            <ul className='mt-1.5 space-y-2 text-text_secundar'>
              <li className='flex items-center space-x-2'>
                <FaRegCheckCircle className='shrink-0 text-grad text-[17px]'/>
                <p><span className='text-white font-medium'>Procesor Intel® Core™ i9-14900HX</span> - 24 nuclee (8P + 16E), frecventa Turbo pana la 5.8 GHz</p>
              </li>
              <li className='flex items-center space-x-2'>
                <FaRegCheckCircle className='shrink-0 text-grad text-[17px]'/>
                <p><span className='text-white font-medium'>Ecran ROG Nebula Display 16"</span> - QHD+ (2560x1600), 240Hz, 3ms, 100% DCI-P3, G-SYNC</p>
              </li>
              <li className='flex items-center space-x-2'>
                <FaRegCheckCircle className='shrink-0 text-grad text-[17px]'/>
                <p><span className='text-white font-medium'>ROG Intelligent Cooling</span> - 3 ventilatoare Tri-Fan si metal lichid Conductonaut Extreme</p>
              </li>
              <li className='flex items-center space-x-2'>
                <FaRegCheckCircle className='shrink-0 text-grad text-[17px]'/>
                <p><span className='text-white font-medium'>MUX Switch + NVIDIA Advanced Optimus</span> - latente minime si FPS maxim in jocuri competitive</p>
              </li>
            </ul>


            <button className='flex items-center space-x-1.5 mt-3 text-grad/80 hover:text-grad cursor-pointer transition-all duration-300 ease-in-out'>
              <p>Vezi toate specificatiile tehnice</p>
              <FaArrowDown/>
            </button>


            <div className='grid grid-cols-2 max-modf5:grid-cols-1 gap-3 mt-3'>
              <div className='px-3 py-3 rounded-xl border border-bordura1 flex items-center space-x-3'>
                <div className='px-1.5 py-1.5 rounded-lg bg-hovr3/15 text-hovr3 border border-bordura1'>
                  <IoReload className='shrink-0 scale-x-[-1]'/>
                </div>
                <div>
                  <p className='text-[12px] font-medium'>Retur Gratuit</p>
                  <p className='text-text_secundar text-[11px]'>30 zile calendaristice</p>
                </div>
              </div>

              <div className='px-3 py-3 rounded-xl border border-bordura1 flex items-center space-x-3'>
                <div className='px-1.5 py-1.5 rounded-lg bg-hovr3/15 text-hovr3 border border-bordura1'>
                  <IoShieldOutline className='shrink-0 '/>
                </div>
                <div>
                  <p className='font-medium text-[12px]'>Garantie Inclusa</p>
                  <p className='text-text_secundar text-[11px]'>24 luni</p>
                </div>
              </div>


              
            </div>
          </div>
          
        </div>



        <div className='w-[25%] max-modf:w-full border border-bordura1 px-3 py-3 rounded-lg bg-fundal_card text-[14px]'>
          <p className='text-text_secundar'>PRP: <span className='line-through'>{produse[0].pret_redus} LEI</span></p>
          <p className=' font-bold text-[23px]'>{produse[0].pret} LEI</p>
          <p className='text-text_secundar'>Pret cu TVA inclus (19%)</p>

          <div className='flex items-center space-x-3 mt-1.5'>
            <FaRegCreditCard className='shrink-0 text-grad'/>
            <p>12 rate fara dobanda: <span className='text-grad'>140 Lei/Luna</span></p>
          </div>

          
          <div className='flex items-center space-x-3 mt-1.5'>
            <FiTruck className='shrink-0 text-grad'/>
            <p className='text-text_secundar'>Livrare estimata: <span className='text-white'>Maine, 10 Decembrie</span>. <span className='text-[12px]'>Gratuit in Timisoara, prin curier sau Easybox</span>.</p>
          </div>
          
          <div className='flex items-center space-x-3 mt-1.5'>
            <LiaWarehouseSolid className='shrink-0 text-grad'/>
            <p className='text-text_secundar'>Vandut si livrat de: <span className='text-white'>TechSore.ro</span>.</p>
          </div>


          <div className='mt-4 border-t py-3 border-t-bordura1'>
            <p className='font-medium text-text_secundar'>Servicii suplimentare optionale:</p>

            <div className='flex items-center space-x-3 mt-1.5'>
              <input type="checkbox" name="" id="" />
              <div>
                <p>Garantie Extinsa +3 ani.</p>
                <p className='text-grad  font-bold text-[13px]'>+349.99 Lei</p>
              </div>
            </div>
            <div className='flex items-center space-x-3 mt-1.5'>
              <input type="checkbox" name="" id="" />
              <div>
                <p>Asigurare Daune Accidentale 1 An.</p>
                <p className='text-grad  font-bold text-[13px]'>+119.99 Lei</p>
              </div>
            </div>
          </div>


          <button className='flex  items-center space-x-3 w-full justify-center border px-3 py-3 rounded-xl bg-butoane hover:bg-but_hover transition-all duration-300 ease-in-out border-bordura1 text-black text-[17px] font-medium cursor-pointer'>
            <GrCart className='shrink-0'/>
            <p>Adauga in cos</p>
          </button>

          <button className='flex mt-4  items-center space-x-3 w-full justify-center border border-bordura1 px-3 py-2 transition-all duration-300 ease-in-out rounded-xl hover:bg-fundal_inp bg-fundal_principal text-white text-[14px] font-medium cursor-pointer'>
            <FaRegHeart className='shrink-0 text-red-400'/>
            <p>Adauga la Favorite</p>
          </button>

          
        </div>
      </div>
      

      <ul className='mt-4 border-y py-3 border-y-bordura flex items-center space-x-5 overflow-x-auto text-text_secundar font-medium scrollbar-thin'>
        
          <li className={`shrink-0 cursor-pointer`}>
            <a href="#sectiune-1" onClick={(e)=>{
              e.preventDefault();
              document.getElementById("sectiune-1")?.scrollIntoView();
            }}>
              <p>Descriere</p>
            </a>
          </li>
        
          <li className={`shrink-0 cursor-pointer`}>
            <a href="#sectiune-2" onClick={(e)=>{
              e.preventDefault();
              document.getElementById("sectiune-2")?.scrollIntoView();
            }}>
              <p>Specificatii tehnice</p>
            </a>
          </li>
        
          <li className={`shrink-0 cursor-pointer`}>
            <a href="#sectiune-3" onClick={(e)=>{
              e.preventDefault();
              document.getElementById("sectiune-3")?.scrollIntoView();

            }}>
              <p>Recenzii (10)</p>
            </a>
          </li>
       
        
          <li className={`shrink-0 cursor-pointer`}>
            <a href="#sectiune-4" onClick={(e)=>{
              e.preventDefault();
              document.getElementById("sectiune-4")?.scrollIntoView();
            }}>
              <p>Intrebari si raspunsuri</p>
            </a>
          </li>
        
      </ul>


      <section id={"sectiune-1"}>
        <div className='flex  items-center space-x-3 py-3  text-[19px] font-medium'>
          <FaRegFileLines className='shrink-0  text-grad'/>
          <p className='text-[22px]'>Descriere produs</p>

          
        </div>

        <p>Proiectat pentru pasionati de eSports si creatorii de continut, noul {produse[0].nume} combina puterea bruta a procesorului Intel Core I9-14900HX cu performanta grafica NVIDIA GeForce RTX 4070 cu TGB maxim de 140W.</p>

        <div className='grid grid-cols-3 gap-3 text-[14px] mt-3 max-modf3:grid-cols-1'>

          <div className='px-3 py-3 border border-bordura rounded-xl bg-fundal_card'>
            <p className='font-bold'>ROG Intelligent Cooling</p>

            <p className='text-text_secundar'>Radiator pe toata latimea sasiului, 7 cunducte termice din cupru si metal lichid Conductonaut Extreme.</p>
          </div>


          <div className='px-3 py-3 border border-bordura rounded-xl bg-fundal_card'>
            <p className='font-bold'>Ecran Rog Nebula Display</p>
            <p className='text-text_secundar'>Panou IPS ultra-rapid de 16 inchi, QHD + (2560 x 1600), 240Hz, 3ms, luminiozitate 500 biti.</p>
          </div>


          <div className='px-3 py-3 border border-bordura rounded-xl bg-fundal_card'>
            <p className='font-bold'>Baterie 90Wh & Thunderbolt 4</p>
            <p className='text-text_secundar'>Incarcare rapida USB-C power Delivery pana la 1000W si conectivitate WI-FI.</p>
          </div>
        </div>
      </section>


      

      <section id={"sectiune-2"}>

        <div className='flex items-center space-x-3 justify-between'>

          <div className='flex  items-center space-x-3 py-3  text-[19px] font-medium'>
            <LuSlidersHorizontal className='shrink-0  text-grad'/>
            <p className='text-[22px]'>Specificatii tehnice</p>
          </div>
          <div className='text-[14px] text-text_secundar'>
            <p>Cod: Rog-G6141JR-N4082</p>
          </div>
        </div>


        <div className='grid grid-cols-2 gap-3 max-modf1:grid-cols-1'>
          <div className='bg-fundal_card  rounded-xl border border-bordura1'>
            <p className='bg-fundal_principal rounded-t-xl px-3 py-1.5 text-grad text-[15px] font-bold'>PROCESOR & GRAFICA</p>
            <div className='grid grid-cols-2 gap-3 px-3 py-1.5 border-t text-[15px] border-t-bordura'>
              <p className='text-text_secundar font-medium'>Model procesor</p>
              <p>Intel Core i9-14900HX (5.80 GHz)</p>
            </div>
            <div className='grid grid-cols-2 gap-3 px-3 py-1.5 border-t text-[15px] border-t-bordura bg-fundal_inp'>
              <p className='text-text_secundar font-bold'>Placa video</p>
              <p>NVIDIA GeForce RTX 4070 8 GB GDDRS (140W)</p>
            </div>
            <div className='grid grid-cols-2 gap-3 px-3 py-1.5 border-t text-[15px] border-t-bordura'>
              <p className='text-text_secundar font-bold'>Tehnologii</p>
              <p>DLSS 3.5, Ray Tracing, MUX Switch</p>
            </div>
          </div>

          <div className='bg-fundal_card  rounded-xl border border-bordura1'>
            <p className='bg-fundal_principal rounded-t-xl px-3 py-1.5 text-grad text-[15px] font-bold'>DISPLAY, MEMORIE & CONECTIVITATE</p>
            <div className='grid grid-cols-2 gap-3 px-3 py-1.5 border-t text-[15px] border-t-bordura'>
              <p className='text-text_secundar font-medium'>Afisaj</p>
              <p>16 QHD+ (2560 x 1600), 240Hz, 100% DCI-P3</p>
            </div>
            <div className='grid grid-cols-2 gap-3 px-3 py-1.5 border-t text-[15px] border-t-bordura bg-fundal_inp'>
              <p className='text-text_secundar font-bold'>Memorie & Stocare</p>
              <p>32GB DDRS 5600MHz / 1TB SSD PCIe 4.0</p>
            </div>
            <div className='grid grid-cols-2 gap-3 px-3 py-1.5 border-t text-[15px] border-t-bordura'>
              <p className='text-text_secundar font-bold'>Porturi & Greutate</p>
              <p>Thunderbolt 4, HDMI 2.1, WI-FI 6E / 2.50 Kg</p>
            </div>
          </div>


          
        </div>
      </section>


      <section id={"sectiune-3"}>
        <div className='flex items-center justify-between pt-3 space-x-3'>
          <div className='-space-y-1'>
            <div className='flex  items-center space-x-3    text-[19px] font-medium'>
              <FaStar className='shrink-0  text-yellow-400'/>
              <p className='text-[22px]'>Recenzii clienti</p>
            </div>
            <p className='text-[12.75px] text-text_secundar'>Pareri reale de la cumparatorii verificati TechStore.ro</p>
          </div>

          <button className='flex items-center space-x-1.5 bg-butoane px-3 py-1.5 rounded-xl text-black font-medium hover:bg-but_hover cursor-pointer transition-all duration-300 ease-in-out'>
            <FaRegPenToSquare/>
            <p>Adauga un review</p>
          </button>
        </div>


        <div className='mt-3 bg-fundal_card px-3 py-3 rounded-xl border flex modf1:space-x-3 border-bordura max-modf1:flex-col max-modf1:space-y-3'>


          <div className='w-[25%] max-modf1:w-full  flex flex-col justify-center items-center'>
            <p className='font-bold text-[36px]'>4.85</p>
            <ul className='flex space-x-1 '>
              {
                [1,2,3,4,5].map(star=>(
                  <li className='' key={star}>
                    <FaStar className={`shrink-0 ${Math.round(produse[0].rating)>=star?"text-yellow-400":"text-text_secundar"}`}/>
                  </li>
                ))
              }
            </ul>
            <p className='text-text_secundar text-[12px]'>Bazat pe {produse[0].nr_recenzii} evaluari</p>
          </div>


          <div className='w-[75%] max-modf:w-full border-l border-l-bordura pl-3'>
            <ul>
              {
                [
                  {id:1,nume:"5 stele", procent:86},
                  {id:2,nume:"4 stele", procent:11},
                  {id:3,nume:"3 stele", procent:2},
                  {id:4,nume:"2 stele", procent:1},
                  {id:5,nume:"1 stele", procent:0},
                ].map(r=>(
                  <li key={r.id} className='flex items-center space-x-3 '>

                    <div className='w-[9%] max-modf:w-[12%] max-modf2:w-[20%] shrink-0'>
                      <p className='shrink-0'>{r.nume}</p>
                    </div>



                    <div className='w-[82%] max-modf:w-[76%] max-modf2:w-[60%]'>
                      <div className='relative border border-bordura1 w-full  py-1.5 bg-fundal_inp rounded-full'>
                        <div style={{width: `${r.procent}%`}} className={`  py-1.5 rounded-full absolute top-1/2 -translate-y-1/2 bg-yellow-400`}></div>
                      </div>
                    </div>



                    <div  className='text-end w-[9%] max-modf:w-[12%] max-modf2:w-[20%]'>
                      <p>{r.procent}%</p>
                    </div>
                  </li>
                ))
              }
            </ul>

            
          </div>


        </div>


        <div className='flex items-center space-x-3 justify-between py-6'>
          <div className='flex   items-center space-x-3 pb-3 overflow-x-auto scrollbar-thin'>
            <button className={`px-3 py-1 rounded-xl bg-grad text-black font-medium border border-bordura1 cursor-pointer`}>Toate</button>
            <button className={`px-3 py-1 rounded-xl bg-fundal_inp   font-medium border border-bordura1 flex items-center space-x-1.5 cursor-pointer hover:bg-grad hover:text-black transition-all duration-300 ease-in-out`}><p>5</p> <FaStar className='text-yellow-400'/></button>
            <button className={`px-3 py-1 rounded-xl bg-fundal_inp   font-medium border border-bordura1 flex items-center space-x-1.5 cursor-pointer hover:bg-grad hover:text-black transition-all duration-300 ease-in-out`}><p>4</p> <FaStar className='text-yellow-400'/></button>
            <button className={`px-3 py-1 rounded-xl bg-fundal_inp   font-medium border border-bordura1 flex items-center space-x-1.5 cursor-pointer hover:bg-grad hover:text-black transition-all duration-300 ease-in-out`}><p>3</p> <FaStar className='text-yellow-400'/></button>
            <button className={`px-3 py-1 rounded-xl bg-fundal_inp   font-medium border border-bordura1 flex items-center space-x-1.5 cursor-pointer hover:bg-grad hover:text-black transition-all duration-300 ease-in-out`}><p>2</p> <FaStar className='text-yellow-400'/></button>
            <button className={`px-3 py-1 rounded-xl bg-fundal_inp   font-medium border border-bordura1 flex items-center space-x-1.5 cursor-pointer hover:bg-grad hover:text-black transition-all duration-300 ease-in-out`}><p>1</p> <FaStar className='text-yellow-400'/></button>
          </div>

          <div className='text-[14px] text-text_secundar flex items-center space-x-3 shrink-0'>
            <p>Sorteaza dupa:</p>
            <div className='relative'>
              <button onClick={()=>{setShowSort(!showSort)}} className='flex items-center space-x-3 border border-bordura1 cursor-pointer px-3 py-0.5 rounded-sm'>
                <p>Cele mai utile</p>
                <IoIosArrowDown/>
              </button>
              <ul className={`absolute bg-fundal_inp overflow-hidden w-full border border-bordura1 ${showSort?"max-h-100 opacity-100":"max-h-0 opacity-0"}`}>
                <li className='px-3 py-0.5 hover:bg-fundal_inp transition-all duration-300 ease-in-out cursor-pointer'>Cele mai utile</li>
                <li className='px-3 py-0.5 hover:bg-fundal_inp transition-all duration-300 ease-in-out cursor-pointer'>Cele mai noi</li>
              </ul>
            </div>
          </div>
        </div>



        <ul>
          <li className='border border-bordura1 px-3 py-3 rounded-xl'>
            <div className='flex items-center space-x-3'>
              <div className='bg-grad/15 border border-bordura1 px-2 py-2 text-grad shrink-0 rounded-full'>
                <p className='shrink-0 font-bold text-[15px]'>MD</p>
              </div>

              <div>
                <p>Mihai Dumitrescu</p>
                <p>3 Decembrie 2</p>
                <ul className='flex space-x-1 '>
                  {
                    [1,2,3,4,5].map(star=>(
                      <li className='' key={star}>
                        <FaStar className={`shrink-0 ${Math.round(produse[0].rating)>=star?"text-yellow-400":"text-text_secundar"}`}/>
                      </li>
                    ))
                  }
                </ul>
              </div>
            </div>

            <div className='mt-3'>
              <p className='font-bold'>Performanta absolut fenomenala in 2K!</p>
              <p className='text-text_secundar text-[15px]'>In CS2 sta constant la 140+ FPS pe rezolutia nativa QHD+, iar ventilatoarele sunt mul mai silentioase decat la genereatia anterioara.</p>
            </div>

            <div className='mt-3 border border-bordura1 px-3 py-3 border-l-3 rounded-lg border-l-grad'>
              <div className='flex items-center space-x-1.5 text-grad'>
                <MdOutlineSubdirectoryArrowRight/>
                <p className='text-[15px] font-medium'>Raspuns oficial TechStore.ro</p>
              </div>
              <p className='text-text_secundar text-[14px]'>Multumim pentru recenzie, Mihai! Spor la gaming!</p>
            </div>

            <div className='mt-3 flex items-center space-x-3'>
              <button className='flex items-center space-x-1.5 text-text_secundar border border-bordura1 px-3 py-0.5 rounded-lg cursor-pointer hover:bg-fundal_card transition-all duration-300 ease-in-out'>
                <AiOutlineLike/>
                <p>Util</p>
              </button>
              <button className='flex items-center space-x-1.5 text-text_secundar border border-bordura1 px-3 py-0.5 rounded-lg cursor-pointer hover:bg-fundal_card transition-all duration-300 ease-in-out'>
                <AiOutlineDislike/>
                <p>Nu e util</p>
              </button>
            </div>
          </li>
        </ul>
      </section>


      <section id={"sectiune-4"} className='py-3'>
         <div className='flex  items-center space-x-3   text-[19px] font-medium'>
          <LuMessageCircleQuestion className='shrink-0 text-[24px]  text-grad'/>
          <p className='text-[22px]'>Intrebari si raspunsuri clienti</p>
        </div>
        <p className='text-[15px] text-text_secundar'>Ai o nealamurire despr compatibilitate sau garantie? Intreaba comunitatea saau specialistii TechStore.</p>

        <div className='flex items-center space-x-3 mt-3'>
          <input className='w-full border border-bordura1 bg-fundal_inp placeholder:text-text_placeholder outline-0 focus:ring-2 focus:ring-grad px-3 py-1.5 rounded-xl' placeholder='Scrie intrebarea ta despre acest produs...' type="text" name="" id="" />
          <button className='shrink-0 border px-3 py-1.5 rounded-xl border-bordura1 bg-grad/50 hover:bg-grad/80 cursor-pointer transition-all duration-300 ease-in-out'>Publica intrebarea</button>
        </div>


        <ul className='mt-4'>
          <li className='border border-bordura1 px-3 py-3 rounded-xl'>
            

            <div className='flex items-center space-x-3'>
              <div className='px-3 text-[14px] rounded-xl border border-bordura1 bg-grad/15 py-1.5 shrink-0'>
                <p>Î</p>
              </div>
              <div className='mt-3'>
                <p className='font-bold'>Are un al doilea slot liber SSD si se pierde garantia daca il montez acasa?</p>
                <p className='text-text_secundar text-[15px]'>Intrebat de Vlad T. &middot; acum 4 zile.</p>
              </div>
            </div>

            <div className='mt-3  px-3 py-3 border-l-3  border-l-grad flex items-center space-x-3'>

              <div className='px-3 text-[14px] rounded-xl border border-bordura1 bg-grad/15 py-1.5 text-grad shrink-0'>
                <p>R</p>
              </div>
              <div className=''>
                
                <p className='text-[15px] font-medium'>Da, dispune de doua sloturi (unul ocupa si unul liber). Upgrade-ul nu afecteaza garantia.</p>
                <p className='text-[14px] text-grad'>Specialst Tehnic TechStore</p>
              </div>
              
            </div>

            
          </li>
        </ul>
      </section>







      
    </div>
  )
}

export default PaginaProduss
