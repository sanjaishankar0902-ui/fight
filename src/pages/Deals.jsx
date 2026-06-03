import React from 'react';
import { Tag, Clock, ArrowRight, Plane } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Deals.css';

const DEALS_DATA = [
    {
        id: 6,
        city: 'Paris',
        country: 'France',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80',
        price: '450',
        discount: '30%',
        code: 'PARIS30',
        description: 'Experience the magic of the City of Light with our exclusive summer offer.'
    },
    {
        id: 4,
        city: 'Tokyo',
        country: 'Japan',
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80',
        price: '950',
        discount: '25%',
        code: 'TOKYO25',
        description: 'Immerse yourself in the perfect blend of tradition and futurism.'
    },
    {
        id: 7,
        city: 'Dubai',
        country: 'UAE',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea904ac6666?auto=format&fit=crop&q=80',
        price: '550',
        discount: '40%',
        code: 'DUBAI40',
        description: 'Luxury awaits in the jewel of the desert. Unbeatable prices for a limited time.'
    },
    {
        id: 8,
        city: 'New York',
        country: 'USA',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4a0e62e6e9?auto=format&fit=crop&q=80',
        price: '320',
        discount: '20%',
        code: 'NYC20',
        description: 'The city that never sleeps is calling. Grab this deal before it flies away.'
    }
];

const Deals = () => {
    const navigate = useNavigate();

    return (
        <div className="deals-container">
            {DEALS_DATA.map((deal) => (
                <section key={deal.id} className="deal-section" style={{ backgroundImage: `url(${deal.image})` }}>
                    <div className="deal-overlay"></div>
                    <div className="deal-content-wrapper container">
                        <div className="deal-tag">
                            <Tag size={16} /> {deal.discount} OFF
                        </div>
                        <h1 className="deal-destination">{deal.city}</h1>
                        <h2 className="deal-country">{deal.country}</h2>
                        <p className="deal-description">{deal.description}</p>

                        <div className="deal-price-block glass-panel">
                            <div className="price-info">
                                <span className="label">Starting from</span>
                                <span className="price">${deal.price}</span>
                            </div>
                            <div className="code-info">
                                <span className="label">Use Code</span>
                                <code className="promo-code">{deal.code}</code>
                            </div>
                        </div>

                        <button className="book-btn" onClick={() => navigate(`/book/${deal.id}`)}>
                            Book Now <ArrowRight size={20} />
                        </button>
                    </div>
                </section>
            ))}
        </div>
    );
};

export default Deals;
