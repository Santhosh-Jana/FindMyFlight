import Header from './component/Header'
import HomeBody from './component/HomeBody'
import { BrowserRouter,Routes,Route } from 'react-router'
import FMFmainpage from './FMFsearchcomponent/FMFmainpage'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FlightBooking from "./FMFsearchcomponent/FlightBooking";


function App() {
  

  return (
    <>
      
      <BrowserRouter>
      <Header />
      <Routes>
      <Route path="/" element={<HomeBody/>}/>
      <Route path="/myflight" element={<FMFmainpage/>}/>
      <Route path="/booking" element={<FlightBooking/>}/>
      </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
