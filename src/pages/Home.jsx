import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    const [searchData, setSearchData] = useState({
        from: '',
        to: '',
        date: '',
        passengers: 1
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchData.from && searchData.to) {
            // Navigate to search results with query params
            const params = new URLSearchParams(searchData).toString();
            navigate(`/search?${params}`);
        }
    };

    const handleChange = (e) => {
        setSearchData({ ...searchData, [e.target.name]: e.target.value });
    };

    return (
        <div className="home">
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">
                        Discover your next <br />
                        <span className="title-gradient">Great Adventure</span>
                    </h1>
                    <p className="hero-subtitle">
                        Explore the world with premium comfort and exclusive deals on millions of flights.
                    </p>

                    <form className="search-form glass-panel" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label><MapPin size={18} /> From</label>
                            <input
                                type="text"
                                name="from"
                                placeholder="New York (JFK)"
                                value={searchData.from}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label><MapPin size={18} /> To</label>
                            <input
                                type="text"
                                name="to"
                                placeholder="London (LHR)"
                                value={searchData.to}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label><Calendar size={18} /> Date</label>
                            <input
                                type="date"
                                name="date"
                                value={searchData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label><Users size={18} /> Passengers</label>
                            <input
                                type="number"
                                name="passengers"
                                min="1"
                                max="10"
                                value={searchData.passengers}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit" className="search-btn btn-primary">
                            <Search size={20} />
                            Search Flights
                        </button>
                    </form>
                </div>
            </section>

            <section className="features container">
                <div className="feature-card glass-panel">
                    <h3>Best Price Guarantee</h3>
                    <p>Find the lowest prices on flights to destinations worldwide.</p>
                </div>
                <div className="feature-card glass-panel">
                    <h3>24/7 Support</h3>
                    <p>Our dedicated team is here to help you every step of the way.</p>
                </div>
                <div className="feature-card glass-panel">
                    <h3>Easy Booking</h3>
                    <p>Seamless booking process with instant confirmation.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
