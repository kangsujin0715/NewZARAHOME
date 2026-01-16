import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./routes/home/Home";
import Nav from './components/nav/Nav';
import SearchBar from "./components/searchbar/SearchBar";
import BestModal from './components/best/Best';
import BestDetail from './components/best/BestDetail';
import Footer from "./components/footer/Footer";

function App() {
  const location = useLocation();
  // useLocation, useParams, useNavigate 등은 반드시 <BrowserRouter> 안에서만 사용 가능
  
  const searchbar = location.pathname === '/';

  return (
    <div className="App">
      <header className="fixed top-0 w-full z-[3]">
        {searchbar && <SearchBar />}
        <Nav onOffSearchbar={searchbar} />
      </header>
      
      <Routes>
        <Route path="/" element={<Home />} />  
        <Route path="/best"  element={<BestModal />}/>
        <Route path="/best/:id"  element={<BestDetail style={{backgroundColor: '#F8F5EE'}} />}/>
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;
