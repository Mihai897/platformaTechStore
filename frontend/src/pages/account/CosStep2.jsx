import React, { useState } from 'react'
import { FiUser } from 'react-icons/fi';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { FiTruck } from "react-icons/fi";
import { FiBox } from "react-icons/fi";
import { HiOutlineHomeModern } from "react-icons/hi2";
import { IoClose } from 'react-icons/io5';
import { FaSearch } from 'react-icons/fa';

const CosStep2 = () => {
  
  const [tipClient,setTipClient] = useState("fizica");
  const [showJudete,setShowJudete] = useState(false);
  const [showLocatii,setShowLocatii] = useState(false);
  let judete = [
    "Alba",
    "Arad",
    "Arges",
    "Bacau",
    "Bihor",
    "Bistrita-Nasaud",
    "Botosani",
    "Braila",
    "Brasov",
    "Bucuresti",
    "Buzau",
    "Calarasi",
    "Caras-Severin",
    "Cluj",
    "Constanta",
    "Covasna",
    "Dambovita",
    "Dolj",
    "Galati",
    "Giurgiu",
    "Gorj",
    "Harghita",
    "Hunedoara",
    "Ialomita",
    "Iasi",
    "Ilfov",
    "Maramures",
    "Mehedinti",
    "Mures",
    "Neamt",
    "Olt",
    "Prahova",
    "Salaj",
    "Satu Mare",
    "Sibiu",
    "Suceava",
    "Teleorman",
    "Timis",
    "Tulcea",
    "Valcea",
    "Vaslui",
    "Vrancea"
];

const easybox = [
  
  { id: 1, nume: "Easybox Bucurestii Noi 53", locatie: "Bulevardul Bucureștii Noi 53, București" },
  { id: 2, nume: "Easybox Penny Bucurestii Noi", locatie: "Bulevardul Bucureștii Noi 27-29, București" },
  { id: 3, nume: "Easybox Depou Bucurestii Noi", locatie: "Bulevardul Bucureștii Noi 42, București" },


  { id: 4, nume: "Easybox Club Transilvania", locatie: "Bulevardul 1 Decembrie 1918 41, Cluj-Napoca" },
  { id: 5, nume: "Easybox Iulius Mall", locatie: "Strada Alexandru Vaida Voevod 53B, Cluj-Napoca" },
  { id: 6, nume: "Easybox OMV Vlaicu", locatie: "Strada Aurel Vlaicu 140-142, Cluj-Napoca" },

 
  { id: 7, nume: "Easybox Showroom eMAG", locatie: "Bulevardul Liviu Rebreanu 2-5, Timișoara" },
  { id: 8, nume: "Easybox Socar Timișoara", locatie: "Strada Divizia 9 Cavalerie 19, Timișoara" },
  { id: 9, nume: "Easybox Iulius Mall", locatie: "Piața Consiliul Europei 2, Timișoara" },

  
  { id: 10, nume: "Easybox Kaufland Pavlov", locatie: "Strada I. P. Pavlov 14, Iași" },
  { id: 11, nume: "Easybox Piața Alexandru cel Bun", locatie: "Șoseaua Națională 98-100, Iași" },
  { id: 12, nume: "Easybox Hotel Unirea", locatie: "Piața Unirii 3, Iași" },

  
  { id: 13, nume: "Easybox Constanța Centru", locatie: "Strada 1907 10, Constanța" },
  { id: 14, nume: "Easybox Showroom eMAG", locatie: "Bulevardul Tomis 218, Constanța" },
  { id: 15, nume: "Easybox Brick Constanța", locatie: "Strada Ion Roată 3, Constanța" },

  
  { id: 16, nume: "Easybox AWA Brașov", locatie: "Bulevardul 15 Noiembrie 69, Brașov" },
  { id: 17, nume: "Easybox ITC Brașov", locatie: "Strada Alexandru Vlahuță 10, Brașov" },
  { id: 18, nume: "Easybox Green Brașov Business Park", locatie: "Strada Ionescu Crum 1, Brașov" },

 
  { id: 19, nume: "Easybox MOL Galați", locatie: "Strada Teodor Neculuță 24, Galați" },
  { id: 20, nume: "Easybox OMV Galați", locatie: "Strada Traian 438A, Galați" },
  { id: 21, nume: "Easybox Kaufland Galați", locatie: "Strada Victor Vîlcovici 20, Galați" }
];


  const [tipLivrare,selectTipLivrare] = useState('curier');
  return (
    <div className='bg-fundal_card px-3 py-3 rounded-xl w-full border border-bordura1'>
      <div>
        <p className='text-[22px] font-medium'>Adresa de Livrare</p>
      
        <div className='grid grid-cols-3 text-[15px] gap-3 mt-3 max-modf6:grid-cols-2 max-modf4:grid-cols-1'>

          <div>
            <p>Judet <span className='text-eroare'>*</span></p>
            <div className='relative'>
              <button onClick={()=>setShowJudete(!showJudete)} className={`w-full flex items-center justify-between   px-3 py-1.5 select-none  mt-1.5 border border-bordura1 cursor-pointer hover:bg-fundal_inp/50 transition-all duration-300 ease-in-out ${showJudete?"rounded-t-xl bg-fundal_inp/50":"rounded-xl bg-fundal_inp"}`}>
                <p>Bucuresti</p>
                {showJudete?<IoIosArrowUp/>:<IoIosArrowDown/>}
              </button>
              <ul className={`absolute overflow-hidden bg-fundal_card border border-bordura1 rounded-b-xl  transition-all duration-300 ease-in-out overflow-y-scroll scrollbar-thin w-full ${showJudete ? "max-h-40 opacity-100": "max-h-0 opacity-0"}`}>
                {
                  judete.map((j,i)=>(
                    <li className='px-3 py-1.5 hover:bg-fundal_inp cursor-pointer' key={i}>
                      <p>{j}</p>
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>


          <div>
            <p>Localitate <span className='text-eroare'>*</span></p>

            <input className='bg-fundal_inp px-3 py-1.5
            w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Sector 1' name="" id="" />
          </div>

          <div>
            <p>Cod Postal <span className='text-eroare'>*</span></p>

            <input className='bg-fundal_inp px-3 py-1.5
            w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: 0101010' name="" id="" />
          </div>


        </div>

        <div className='grid mt-3 text-[15px] grid-cols-2 gap-3 max-modf6:grid-cols-1'>
          <div >
            <p>Adresa completa (Strada, Nr, Bloc, Scara, Apt) <span className='text-eroare'>*</span></p>
            <input className=' bg-fundal_inp px-3 py-1.5
              w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Sector 1' name="" id="" />
          </div>

          <div >
            <p>Observatii sau repere pentru curier (Optional)</p>
            <input className=' bg-fundal_inp px-3 py-1.5
              w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Interfon 15, lasati la receptie daca nu raspund' name="" id="" />
          </div>
        </div>

        <div className='text-[14px] flex items-center space-x-3 mt-3 text-text_secundar'>
          <input type="checkbox" name="" id="" />
          <p>Salveaza aceasta adresa in contul meu pentru comenzi viitoare.</p>
        </div>
      </div>

      <div className='mt-3'>
        <p className='text-[22px] font-medium'>Tip Client</p>

        <div className='grid max-modf2:grid-cols-1 grid-cols-2 mt-3 text-[14px]'>
          <button onClick={()=>setTipClient("fizica")} className={`flex items-center space-x-1.5 justify-center  px-3 py-1.5 cursor-pointer transition-all duration-300 ease-in-out ${tipClient==="fizica"?"bg-grad text-white":"bg-fundal_inp text-text_secundar hover:text-white"}`}>
            <FiUser/>
            <p>Persoana fizica</p>
          </button>
          <button onClick={()=>setTipClient("juridica")} className={`flex items-center space-x-1.5 justify-center  ${tipClient==="juridica"?"bg-grad text-white":"bg-fundal_inp text-text_secundar hover:text-white"}  transition-all duration-300 ease-in-out px-3 py-1.5 cursor-pointer`}>
            <FiUser/>
            <p>Persoana juridica (Firma)</p>
          </button>
        </div>

        {
          tipClient==="fizica" && (
            <div className='mt-3 grid grid-cols-2 gap-3 text-[14px] max-modf4:grid-cols-1'>
              <div>
                <p>Prenume <span className='text-eroare'>*</span></p>

                <input className='bg-fundal_inp px-3 py-1.5
                w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Alexandru' name="" id="" />
              </div>
              <div>
                <p>Nume de Familie  <span className='text-eroare'>*</span></p>

                <input className='bg-fundal_inp px-3 py-1.5
                w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Popescu' name="" id="" />
              </div>
            </div>
          )
        }
        {
          tipClient==="juridica" && (
            <div>
              <div className='mt-3 grid grid-cols-2 gap-3 text-[14px] max-modf4:grid-cols-1'>
                <div>
                  <p>Prenume <span className='text-eroare'>*</span></p>

                  <input className='bg-fundal_inp px-3 py-1.5
                  w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Alexandru' name="" id="" />
                </div>
                <div>
                  <p>Nume de Familie  <span className='text-eroare'>*</span></p>

                  <input className='bg-fundal_inp px-3 py-1.5
                  w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: Popescu' name="" id="" />
                </div>
              </div>

              <div className='text-[14px] mt-3'>
                <p>Denumire Companie  <span className='text-eroare'>*</span></p>

                <input className='bg-fundal_inp px-3 py-1.5
                w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: SC TECH SOLUTIONS SRL' name="" id="" />
              </div>

              <div className='mt-3 grid grid-cols-2 gap-3 text-[14px] max-modf4:grid-cols-1'>
                <div>
                  <p>Cod Unic Inregistrare (CUI) <span className='text-eroare'>*</span></p>

                  <input className='bg-fundal_inp px-3 py-1.5
                  w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: RO12345678' name="" id="" />
                </div>

                <div>
                  <p>Nr. Reg. Comertului  <span className='text-eroare'>*</span></p>

                  <input className='bg-fundal_inp px-3 py-1.5
                  w-full mt-1.5 rounded-xl border border-bordura1 outline-0 focus:ring-1 focus:ring-grad text-text_principal placeholder:text-text_secundar' type="text" placeholder='Ex: J40/1234/2020' name="" id="" />
                </div>

                
                


              </div>
            </div>
          )
        }
      </div>


      <div className='mt-3'>
        <p className='text-[22px] font-medium'>Metoda de Livrare</p>


        <ul className='mt-3 space-y-3'>


          <li onClick={()=>{selectTipLivrare("curier")}} key={"curier"} className={`flex modf2:items-center max-modf2:flex-col modf2:justify-between px-3 py-3  border  rounded-lg cursor-pointer  ${tipLivrare==="curier"?"border-grad bg-fundal_inp":"border-bordura1 bg-fundal_inp/30"}`}>

            <div className='flex items-center  space-x-3'>
              <input onChange={()=>selectTipLivrare("curier")} checked={tipLivrare==="curier"} type="radio" name="" id="" />
              <div className='flex items-center space-x-3'>
                <div className='px-3 py-3 bg-grad/15 rounded-xl text-grad shrink-0'>
                  <FiTruck className='shrink-0 text-[19px]'/>
                </div>
                <div>
                  <p className='text-[15px] font-bold'>Livrare La Domiciliu (Fan Courier /DPD) <span className='text-[11px] font-normal text-hovr3 bg-grad/15 px-3 py-0.5 rounded-full border border-bordura1'>Cel mai popular</span></p>
                  <p className='text-[13px] text-text_secundar'>Livrare la adresa in 24-48 ore lucratoare</p>
                </div>
              </div>
            </div>


            <div className='text-end'>
              <p className='text-grad font-bold'>GRATUIT</p>
              <p className='text-text_secundar text-[12px]'>(Comanda peste 250 LEI)</p>
            </div>


          </li>

          <li onClick={()=>{selectTipLivrare("sameday");
            setShowLocatii(true);
            document.body.classList.add("overflow-hidden");
          }} key={"sameday"} className={`flex relative max-modf2:flex-col modf2:items-center modf2:justify-between px-3 py-3  border  rounded-lg cursor-pointer ${tipLivrare==="sameday"?"border-grad bg-fundal_inp":"border-bordura1 bg-fundal_inp/30"}`}>

            <div className='flex items-center  space-x-3'>
              <input onChange={()=>selectTipLivrare("sameday")} checked={tipLivrare==="sameday"} type="radio" name="" id="" />
              <div className='flex items-center space-x-3'>
                <div className='px-3 py-3 bg-grad/15 rounded-xl text-yellow-400 shrink-0'>
                  <FiBox className=' shrink-0 text-[19px]'/>
                </div>
                <div>
                  <p className='text-[15px] font-bold'>Sameday Easybox (Locker 24/7)</p>
                  <p className='text-[13px] text-text_secundar'>Alege lockerul dorit din lista</p>
                </div>
              </div>
            </div>


            <div className='text-end'>
              <p className='text-text_principal font-bold'>15 LEI</p>
              
            </div>

            


          </li>

          <li onClick={()=>{selectTipLivrare("personal")}} key={"personal"} className={`flex max-modf2:flex-col modf2:items-center modf2:justify-between px-3 py-3  border  rounded-lg cursor-pointer ${tipLivrare==="personal"?"border-grad bg-fundal_inp":"border-bordura1 bg-fundal_inp/30"}`}>

            <div className='flex items-center  space-x-3'>
              <input onChange={()=>selectTipLivrare("personal")} checked={tipLivrare==="personal"} type="radio" name="" id="" />
              <div className='flex items-center space-x-3'>
                <div className='px-3 py-3 bg-grad/15 rounded-xl text-hovr3 shrink-0'>
                  <HiOutlineHomeModern className='shrink-0 text-[19px]'/>
                </div>
                <div>
                  <p className='text-[15px] font-bold'>Ridicare din Showroom TechStore</p>
                  <p className='text-[13px] text-text_secundar'>Bd. Timisoara Nr. 3B, Bucuresti (gata in 3 ore)</p>
                </div>
              </div>
            </div>


            <div className='text-end'>
              <p className='text-grad font-bold'>GRATUIT</p>
            </div>


          </li>



        </ul>

        {
          showLocatii && (
            <div className='fixed top-0 bottom-0 right-0 left-0 z-300 overflow-hidden  bg-fundal_card/50 flex justify-center items-center px-5 py-5'>
              <div className='px-3 overflow-hidden py-3 bg-black w-160 max-h-[95%]  rounded-xl border border-bordura1'>

                <div className='flex items-center space-x-3 justify-between border-b pb-3 border-b-bordura1'>

                  <div className='flex items-center space-x-3'>
                    <div className='shrink-0 px-2 py-2 bg-yellow-300/19 text-[19px] rounded-xl text-yellow-400'> 
                      <FiBox className='shrink-0'/>
                    </div>
                    <div>
                      <p className='font-bold max-modf2:text-[16px]'>Selecteaza Locker Sameday Easybox</p>
                      <p className='max-modf2:text-[12px] text-[14px] text-text_secundar'>Lockere disponibile 24/7 in Romania</p>
                    </div>
                  </div>

                  <button className='cursor-pointer px-1.5 rounded-lg py-1.5 bg-text_secundar/19 border border-bordura hover:text-white transition-all duration-300 ease-in-out text-text_secundar text-[22px]' onClick={()=>{setShowLocatii(false); document.body.classList.remove("overflow-hidden")}}>
                    <IoClose/>
                  </button>

                </div>

                <div className='relative mt-3'>
                  <input className='pl-9 pr-3 py-1.5 rounded-xl bg-fundal_inp w-full placeholder:text-text_placeholder text-white border border-bordura1 outline-0 text-[15px] focus:ring-1 focus:ring-grad' type="text" placeholder='Cauda dupa strada, oras sau nume' name="" id="" />
                  <FaSearch className='absolute top-1/2 -translate-y-1/2 left-3'/>
                </div>


                <ul className='overflow-hidden overflow-y-scroll scrollbar-thin pr-3 max-h-100 mt-3 space-y-3'>
                  {
                    easybox.map(e=>(
                      <li key={e.id} className='border px-3 py-1.5 rounded-xl flex items-center space-x-3 justify-between cursor-pointer select-none border-bordura1 hover:border-grad transition-all duration-300 ease-in-out bg-fundal_inp'>
                        <div>
                          <p className='font-medium'>{e.nume}</p>
                          <p className='text-[14px] text-text_secundar'>{e.locatie}</p>
                        </div>
                        <button className='bg-grad/30 px-3 py-1.5 rounded-lg border border-bordura1 text-[14px] cursor-pointer text-hovr3 hover:bg-grad/50 transition-all duration-300 ease-in-out'>Alege</button>
                      </li>
                    ))
                  }
                </ul>


              </div>
            </div>
          )
        }
      </div>
    
    </div>
  )
}

export default CosStep2
