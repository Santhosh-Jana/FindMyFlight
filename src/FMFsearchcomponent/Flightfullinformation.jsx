import React from 'react'
import '../FMFsearchcomponent/fullinformation.css'
import { useNavigate } from 'react-router-dom'
function Flightfullinformation({flights}) {

    const navigate=useNavigate();

  return (
    <div className="container mt-3">
      <h3 className="mb-4 text-center fw-bold">Available Flights</h3>

      <div className="row">
        {flights.length > 0 ? (
          flights.map((flight) => (
            <div className="col-12 mb-3" key={flight.flight_id}>
              <div className="card shadow-sm  border-0 rounded-3">
                <div className="card-body d-flex justify-content-between align-items-center">
                  
                  {/* Left Section */}
                  <div>
                    <h5 className="text-primary fw-bold">
                      {flight?.desparture?.Time} ➝ {flight?.arrival?.Time}
                    </h5>
                    <h6 className="fw-semibold">{flight.airline}</h6>
                    <p className="text-muted mb-1">
                      {flight.flight_id} • {flight.cabin_class}
                    </p>
                    <p className="small text-secondary">
                      {flight?.desparture?.city} ({flight?.desparture?.airport}) ➝{" "}
                      {flight.arrival.city} ({flight.arrival.airport})
                    </p>
                    <p className="small">
                      <strong>Date:</strong> {flight?.desparture?.date}
                    </p>
                  </div>

                  {/* Right Section */}
                  <div className="text-end">
                    <h4 className="text-success fw-bold">
                      {flight.price.currency} {flight.price.amount}
                    </h4>
                    <button className="btn btn-primary px-4 rounded-pill shadow-sm"  onClick={() => navigate("/booking", { state: { flight } })}>
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted">No flights found</p>
        )}
      </div>
    </div>
  )
}

export default Flightfullinformation