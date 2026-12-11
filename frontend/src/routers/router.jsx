import { createBrowserRouter, createHashRouter } from "react-router-dom";
import App from "../App";
import { Bs0Circle } from "react-icons/bs";
import Home from "../pages/Home";
import OferteFlash from "../pages/OferteFlash/OferteFlash";
import CentruAjutor from "../components/footer/CentruAjutor";
import Retur from "../components/footer/Retur";
import TermeniSiConditii from "../components/footer/TermeniSiConditii";
import Contact from "../pages/home/Contact.jsx";
import PoliticaDeCofidentialitate from "../components/footer/PoliticaDeCofidentialitate.jsx";
import GarantieSiServicii from "../components/footer/GarantieSiServicii.jsx";
import PoliticaCookie from "../components/footer/PoliticaCookie.jsx";
import CategoriiProduse from "../pages/home/CategoriiProduse.jsx";
import Categorie from "../pages/home/Categorie.jsx";
import Login from "../pages/account/Login.jsx";
import Register from "../pages/account/Register.jsx";
import Favorite from "../pages/Cont/Favorite.jsx";
import CosCumparaturi from "../pages/account/CosCumparaturi.jsx";
import ComandaPlasata from "../pages/account/ComandaPlasata.jsx";
import ComenzileMele from "../pages/account/ComenzileMele.jsx";
import Comanda from "../pages/account/Comanda.jsx";
import PaginaProduss from "../pages/home/PaginaProdus/PaginaProduss.jsx";
import Admin from "../pages/admin/Admin.jsx";
import AdminTablouDeComanda from "../pages/admin/AdminTablouDeComanda.jsx";
import AdminCatalog from "../pages/admin/AdminCatalog.jsx";
import AdminComenzi from "../pages/admin/AdminComenzi.jsx";
import AdminUtilizatori from "../pages/admin/AdminUtilizatori.jsx";
import AdminRecenzii from "../pages/admin/AdminRecenzii.jsx";
import AdminPromotii from "../pages/admin/AdminPromotii.jsx";
import AdminAnalitica from "../pages/admin/AdminAnalitica.jsx";
import AdminSetari from "../pages/admin/AdminSetari.jsx";
const router = createHashRouter([
  {
    path: "/admin",
    element: <Admin />,
    children: [
      {
        index: true,
        element: <AdminTablouDeComanda/>
      },
      {
        path: "/admin/catalog-produse",
        element: <AdminCatalog/>
      },
      {
        path: "/admin/comenzi",
        element: <AdminComenzi/>
      },
      {
        path: "/admin/utilizatori",
        element: <AdminUtilizatori/>
      },
      {
        path: "/admin/recenzii",
        element: <AdminRecenzii/>
      },
      {
        path: "/admin/promotii",
        element: <AdminPromotii/>
      },
      {
        path: "/admin/analitica",
        element: <AdminAnalitica/>
      },
      {
        path: "/admin/setari",
        element: <AdminSetari/>
      }
    ]
    
  },
  {
    path: "/",
    element: <App/>,
    children:[
      {
        index: true,
        element: <Home/>
      },
      {
        path: '/categorii-produse',
        element: <CategoriiProduse/>
      },
      {
        path: "/categorii-produse/:slug",
        element: <Categorie/>
        
      },
      {
        path: "/pagina-produs",
        element: <PaginaProduss/>
      },
      {
        path: "/recomandate",
        element: <div>dsad</div>
      },
      {
        path: "/oferte",
        element: <OferteFlash/>
      },
      {
        path: "/recenzii",
        element: <div>dsad</div>
      },
      {
        path:"/favorite",
        element:<Favorite/>
      },
      {
        path: "/cos-cumparaturi",
        element: <CosCumparaturi/>
      },
      {
        path: "/comenzile-mele",
        element: <ComenzileMele/>
      },
      {
        path: "/comenzile-mele/:numeComanda",
        element: <Comanda/>
      },
      {
        path: '/comanda-plasata',
        element: <ComandaPlasata/>
      }, 
      {
        path: "/contact",
        element: <Contact/>
      },
      {
        path: "/centru-ajutor",
        element: <CentruAjutor />
      },
      {
        path: "/retur",
        element: <Retur/>
      },
      {
        path: "/termeni-si-conditii",
        element: <TermeniSiConditii/>
      },
      {
        path: "/politica-de-cofidentialitate",
        element: <PoliticaDeCofidentialitate/>
      },
      {
        path:"/garantii-si-servicii",
        element: <GarantieSiServicii/>
      },
      {
        path:"/cookies",
        element: <PoliticaCookie/>
      }
    ]
  },
  
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/register",
    element: <Register/>
  }
]);

export default router;