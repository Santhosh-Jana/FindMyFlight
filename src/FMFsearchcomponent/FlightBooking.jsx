import React from 'react'
import { useState } from 'react'
import { useLocation , useNavigate} from "react-router-dom";

function FlightBooking() {
    const location = useLocation();
    const { flight } = location.state || {};
    const navi=useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        gender: "",
        dob: "",
        nationality: "",
        idProof: "",
        contact: "",
        email: "",
        seat: "",
        baggage: "15kg",
        meal: "",
        paymentMethod: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Booking Details:", formData);

    };

    function empty(e) {
        alert("Booking Submitted Successfully!");
        setFormData({
            fullName: "",
            gender: "",
            dob: "",
            nationality: "",
            idProof: "",
            contact: "",
            email: "",
            seat: "",
            baggage: "15kg",
            meal: "",
            paymentMethod: "",
        })

        navi("/");

    }

    return (
        <div className="container mt-4 mb-5">
            <h3 className="text-center fw-bold mb-4">Flight Booking</h3>

            {/* Flight Summary */}
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body d-flex justify-content-between">
                    <div>
                        <h5 className="fw-bold text-primary">
                            {flight?.desparture?.city} ({flight?.desparture?.airport}) ➝{" "}
                            {flight?.arrival?.city} ({flight?.arrival?.airport})
                        </h5>
                        <p className="mb-1">
                            {flight?.desparture?.date} | {flight?.desparture?.Time} ➝{" "}
                            {flight?.arrival?.Time}
                        </p>
                        <p className="mb-0">{flight?.airline} • {flight?.cabin_class}</p>
                    </div>
                    <div className="text-end">
                        <h4 className="text-success fw-bold">
                            {flight?.price?.currency} {flight?.price?.amount}
                        </h4>
                    </div>
                </div>
            </div>

            {/* Booking Form */}
            <form className="card shadow-sm border-0 p-4" onSubmit={handleSubmit}>
                <h5 className="fw-bold mb-3">Passenger Information</h5>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            className="form-control"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Gender</label>
                        <select
                            name="gender"
                            className="form-select"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Choose...</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Date of Birth</label>
                        <input
                            type="date"
                            name="dob"
                            className="form-control"
                            value={formData.dob}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="row mb-3">
                    <div className="col-md-4">
                        <label className="form-label">Nationality</label>
                        <input
                            type="text"
                            name="nationality"
                            className="form-control"
                            value={formData.nationality}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">ID Proof (Passport / Aadhar)</label>
                        <input
                            type="text"
                            name="idProof"
                            className="form-control"
                            value={formData.idProof}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <h5 className="fw-bold mt-4 mb-3">Contact Information</h5>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">Contact Number</label>
                        <input
                            type="tel"
                            name="contact"
                            className="form-control"
                            value={formData.contact}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <h5 className="fw-bold mt-4 mb-3">Preferences</h5>
                <div className="row mb-3">
                    <div className="col-md-4">
                        <label className="form-label">Seat Preference</label>
                        <select
                            name="seat"
                            className="form-select"
                            value={formData.seat}
                            onChange={handleChange}
                        >
                            <option value="">Choose...</option>
                            <option>Window</option>
                            <option>Aisle</option>
                            <option>Middle</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Baggage</label>
                        <select
                            name="baggage"
                            className="form-select"
                            value={formData.baggage}
                            onChange={handleChange}
                        >
                            <option>15kg</option>
                            <option>20kg</option>
                            <option>25kg</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Meal Preference</label>
                        <select
                            name="meal"
                            className="form-select"
                            value={formData.meal}
                            onChange={handleChange}
                        >
                            <option value="">Choose...</option>
                            <option>Veg</option>
                            <option>Non-Veg</option>
                            <option>Jain</option>
                            <option>Vegan</option>
                        </select>
                    </div>
                </div>

                <h5 className="fw-bold mt-4 mb-3">Payment</h5>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">Payment Method</label>
                        <select
                            name="paymentMethod"
                            className="form-select"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Choose...</option>
                            <option>UPI</option>
                            <option>Credit Card</option>
                            <option>Debit Card</option>
                            <option>Net Banking</option>
                        </select>
                    </div>
                </div>

                <div className="text-center mt-4">
                    <button type="submit" className="btn btn-success px-5 fw-bold" onClick={empty}>
                        Confirm Booking
                    </button>
                </div>
            </form>
        </div>
    );
}


export default FlightBooking