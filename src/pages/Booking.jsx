import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, User, ShieldCheck } from 'lucide-react';
import flightsData from '../data/flights.json';
import './Booking.css';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [flight, setFlight] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        passport: ''
    });

    useEffect(() => {
        // Simulate fetching flight by ID
        const foundFlight = flightsData.find(f => f.id === parseInt(id));
        setFlight(foundFlight);
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate booking API call
        setTimeout(() => {
            navigate('/confirmation', { state: { bookingRef: 'SKY-' + Math.floor(Math.random() * 100000), flight } });
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (!flight) return <div className="loading-state">Loading booking details...</div>;

    return (
        <div className="booking-page container">
            <h1 className="page-title">Complete Your Booking</h1>

            <div className="booking-layout">
                <div className="booking-form-section glass-panel">
                    <h2><User size={20} /> Passenger Details</h2>
                    <form id="bookingForm" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    required
                                    value={formData.firstName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    required
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Passport Number</label>
                            <input
                                type="text"
                                name="passport"
                                required
                                value={formData.passport}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="payment-section">
                            <h2><CreditCard size={20} /> Payment Method</h2>
                            <div className="payment-placeholder">
                                <p>Mock Payment Gateway</p>
                                <p className="secure-badge"><ShieldCheck size={16} /> Secure Transaction</p>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary confirm-btn">
                            Confirm Booking • ${flight.price}
                        </button>
                    </form>
                </div>

                <div className="flight-summary glass-panel">
                    <h3>Booking Summary</h3>
                    <div className="summary-flight">
                        <div className="summary-route">
                            <span className="code">{flight.from.code}</span>
                            <span className="line"></span>
                            <span className="code">{flight.to.code}</span>
                        </div>
                        <p className="summary-airline">{flight.airline}</p>
                        <p className="summary-date">{flight.from.city} to {flight.to.city}</p>

                        <div className="price-breakdown">
                            <div className="price-row">
                                <span>Flight Fare</span>
                                <span>${flight.price}</span>
                            </div>
                            <div className="price-row">
                                <span>Taxes & Fees</span>
                                <span>$45</span>
                            </div>
                            <br />
                            <div className="price-row total">
                                <span>Total</span>
                                <span>${flight.price + 45}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
