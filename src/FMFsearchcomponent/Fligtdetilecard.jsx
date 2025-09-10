import Card from 'react-bootstrap/Card';
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import cardimg from "../FMFimages/cardsearchimg.png"
import { useState } from 'react';

function Fligtdetilecard({ flight }) {
    // const [Display , setDisplay]=useState(false);

    return (
   
       <div className=''>
            <Card className='ms-3' style={{ width: '770px' }}>
                <Card.Body className="shadow 1px 10x p-3  bg-white rounded">
                    <div className='d-flex justify-content-between align-items-center'>
                        <Card.Title className='text-primary fs-6'><time>{flight.desparture.Time}</time>-<time>{flight.arrival.Time}</time> </Card.Title>
                        <span><HiOutlineDotsHorizontal /></span>
                    </div>
                    <div className='d-flex align-items-center justify-content-between'>
                        <div className='d-flex align-items-center gar-2'>
                            <img src={cardimg} alt="flightimg" width={50} />
                            <div>
                                <h5 className='mb-1'>{flight.airline}</h5>
                                <p className='mb-1 text-success fs-6'>{flight.flight_id} . {flight.Country} . {flight.cabin_class}</p>
                            </div>
                        </div>
                        <div className='text-end'>
                            <h5 className='mb-1'>{flight.price.currency}{flight.price.amount}</h5>
                            <p className='mb-1 text-secondary-subtle'>Price</p>
                        </div>
                    </div>
                    <div className=" mt-3">
                        <button className="btn btn-primary btn-sm px-4" >
                            Book Now
                        </button>
                    </div>

                </Card.Body>
            </Card>
        </div>



    )
}

export default Fligtdetilecard