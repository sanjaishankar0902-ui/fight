import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Filter, ArrowLeft } from 'lucide-react';
import FlightCard from '../components/FlightCard';
import flightsData from '../data/flights.json';
import './SearchResults.css';

const SearchResults = () => {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);

    const from = searchParams.get('from') || 'New York';
    const to = searchParams.get('to') || 'London';
    const date = searchParams.get('date');

    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API fetch delay
        setLoading(true);
        setTimeout(() => {
            // In a real app, we would filter by params here
            // For demo, we just return the mock data
            setFlights(flightsData);
            setLoading(false);
        }, 1000);
    }, [location.search]);

    return (
        <div className="search-results-page">
            <div className="results-header">
                <div className="container">
                    <Link to="/" className="back-link">
                        <ArrowLeft size={20} /> Back to Search
                    </Link>
                    <div className="header-content">
                        <div>
                            <h1 className="route-title">{from} <span className="to-arrow">→</span> {to}</h1>
                            <p className="trip-info">{date} • 1 Passenger • Economy</p>
                        </div>
                        <button className="filter-btn glass-panel">
                            <Filter size={18} /> Filters
                        </button>
                    </div>
                </div>
            </div>

            <div className="container results-container">
                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Scanning airlines for best deals...</p>
                    </div>
                ) : (
                    <div className="flights-list">
                        {flights.map(flight => (
                            <FlightCard key={flight.id} flight={flight} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchResults;
