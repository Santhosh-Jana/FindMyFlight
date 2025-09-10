import { useState } from "react";
import Search from "./Search";
import axios from 'axios';
import FlightSliderCard from "./FlightSliderCard";
import Fligtdetilecard from "./Fligtdetilecard";
import Flightfulldata from "./Flightfullinformation";
import Lottie from "lottie-react";
import flightanime from "../FMFimages/FlightLoding.json";
import '../FMFsearchcomponent/fmfmain.css';

function FMFmainpage() {

  const [flightDatas, setFlightDatas] = useState([]);
  const [singledata, setSingeldata] = useState();
  const [loading, setLoading] = useState(true);
  

  const getapidata = async (from, to, date) => {
    const response = await axios.get(`http://localhost:3000/FlightDatas?desparture.city=${from}&arrival.city=${to}&desparture.date=${date}`)

    if (response.data.length > 0) {
      setFlightDatas(response.data);
      setSingeldata(response.data[0]);
      
      setLoading(false);
    } else {
      setLoading(true);
    }
  }
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-7 ">
          <div className="mb-3">
            <Search getdata={getapidata} />
          </div>


          <div>
            {loading ? <Lottie className="anime" animationData={flightanime} />
              : (
                <FlightSliderCard>
                  {flightDatas.map((flight) => (
                    <Fligtdetilecard key={flight.id} flight={flight} />
                  ))}
                </FlightSliderCard>
              )}
          </div>
        </div>
              
        <div className="col-md-4 ms-5">
          <div className="position-sticky top-0 h-100">

            <Flightfulldata flights={flightDatas}/>
          </div>
        </div>
      </div>
    </div>
  )

}
export default FMFmainpage