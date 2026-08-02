import Navbar from "./components/Navbar";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Premium from "./pages/Premium";
import Support from "./pages/Support";
import Download from "./pages/Download";
import InstallApp from "./pages/InstallApp";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from  "./pages/Home";
import Bottom from "./components/Bottom";
import { useLocation } from "react-router-dom";


function App() {

  const location = useLocation();

  const hideLayoutPages = [
    "/login",
    "/signup",
    "/premium",
    "/support",
    "/download",
    "/installApp"
  ];

  const hideLayout = hideLayoutPages.includes(location.pathname);

  return (
   <>
    {!hideLayout && <Navbar/>}
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/premium" element={<Premium/>}/>
      <Route path="/support" element={<Support/>}/>
      <Route path="/download" element={<Download/>}/>
      <Route path="/installApp" element={<InstallApp/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>

     {!hideLayout  && <Bottom/>}

   </>
  
  );
}

export default App;