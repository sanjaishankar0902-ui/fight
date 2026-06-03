import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Award } from 'lucide-react';
import './FlightCard.css';

const FlightCard = ({ flight }) => {
    const navigate = useNavigate();

    return (
        <div className="flight-card glass-panel">
            <div className="flight-info-left">
                <div className="airline-info">
                    <div className="airline-icon">
                        <Plane size={24} />
                    </div>
                    <div>
                        <h4 className="airline-name">{flight.airline}</h4>
                        <span className="flight-number">{flight.flightNumber}</span>
                    </div>
                </div>

                <div className="flight-route">
                    <div className="route-time">
                        <span className="time">{flight.from.time}</span>
                        <span className="code">{flight.from.code}</span>
                    </div>

                    <div className="route-visual">
                        <span className="duration">{flight.duration}</span>
                        <div className="route-line">
                            <span className="dot start"></span>
                            <Plane size={14} className="plane-icon" />
                            <span className="dot end"></span>
                        </div>
                        <span className="stop-info">{flight.stops}</span>
                    </div>

                    <div className="route-time">
                        <span className="time">{flight.to.time}</span>
                        <span className="code">{flight.to.code}</span>
                    </div>
                </div>
            </div>

            <div className="flight-price-section">
                <div className="price-tag">
                    <span className="currency">$</span>
                    <span className="amount">{flight.price}</span>
                </div>
                <div className="tags">
                    <span className="tag"><Award size={12} /> {flight.seatClass}</span>
                </div>
                <button
                    className="btn-primary select-btn"
                    onClick={() => navigate(`/book/${flight.id}`)}
                >
                    Select Flight
                </button>
            </div>
        </div>
    );
};

export default FlightCard;
