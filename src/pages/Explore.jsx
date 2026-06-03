import React from 'react';
import './Explore.css';

const destinations = [
    { id: 1, city: 'Paris', country: 'France', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop', price: 550 },
    { id: 2, city: 'Tokyo', country: 'Japan', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop', price: 950 },
    { id: 3, city: 'Santorini', country: 'Greece', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1000&auto=format&fit=crop', price: 720 },
    { id: 4, city: 'New York', country: 'USA', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop', price: 450 },
    { id: 5, city: 'Dubai', country: 'UAE', img: 'https://images.unsplash.com/photo-1512453979798-5ea932a23644?q=80&w=1000&auto=format&fit=crop', price: 680 },
    { id: 6, city: 'Bali', country: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop', price: 890 },
];

const Explore = () => {
    return (
        <div className="explore-page container">
            <div className="page-header">
                <h1>Explore Destinations</h1>
                <p>Discover the most popular destinations for your next adventure.</p>
            </div>

            <div className="destinations-grid">
                {destinations.map(dest => (
                    <div key={dest.id} className="destination-card glass-panel">
                        <div className="card-image" style={{ backgroundImage: `url(${dest.img})` }}></div>
                        <div className="card-content">
                            <div className="dest-info">
                                <h3>{dest.city}</h3>
                                <span className="country">{dest.country}</span>
                            </div>
                            <div className="dest-price">
                                <span className="label">From</span>
                                <span className="price">${dest.price}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Explore;
