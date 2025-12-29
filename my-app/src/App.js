import{ BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from './component/Navbar';
import SeatLayout from "./component/SeatLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Search from "./pages/Search";
import Ticket from "./pages/Ticket";
import Categories from "./pages/Categories";
import Offers from "./pages/Offers";
import BusDetails from "./pages/BusDetails";
import BusList from "./pages/BusList";
import Footer from "./component/Footer";


function App() {
  return (
        <BrowserRouter>

        <Navbar />
        <SeatLayout />
        <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/login" element={<Login />} />
        <Route path="/search" element={<Search />} />
         <Route path="/ticket" element={<Ticket />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/buses" element={<BusList />} />
        <Route path="/bus/:id" element={<BusDetails />} />
        </Routes>
        <Footer />

        </BrowserRouter>
        
    
  );
}

export default App;
