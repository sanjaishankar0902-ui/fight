import React, { useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './Confirmation.css';

const Confirmation = () => {
    const location = useLocation();
    const { bookingRef, flight } = location.state || {}; // Get data passed from booking
    const ticketRef = useRef();

    if (!bookingRef) return <div className="container">Error: No booking found. <Link to="/">Go Home</Link></div>;

    const handleDownload = async () => {
        const element = ticketRef.current;
        if (!element) return;

        try {
            const canvas = await html2canvas(element, { scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Ticket_${bookingRef}.pdf`);
        } catch (err) {
            console.error("Failed to generate PDF", err);
        }
    };

    return (
        <div className="confirmation-page container">
            <div className="success-message">
                <div className="success-icon">
                    <CheckCircle size={64} />
                </div>
                <h1>Booking Confirmed!</h1>
                <p>Your flight to {flight?.to.city} is all set.</p>
            </div>

            <div className="ticket-card glass-panel" ref={ticketRef}>
                <div className="ticket-header">
                    <span className="booking-ref">Ref: {bookingRef}</span>
                    <span className="airline">{flight?.airline}</span>
                </div>

                <div className="ticket-body">
                    <div className="ticket-route">
                        <div className="port">
                            <span className="code">{flight?.from.code}</span>
                            <span className="time">{flight?.from.time}</span>
                            <span className="city">{flight?.from.city}</span>
                        </div>

                        <div className="flight-visual">
                            <span className="flight-num">{flight?.flightNumber}</span>
                            <div className="dashed-line">---------------- &gt;</div>
                            <span className="duration">{flight?.duration}</span>
                        </div>

                        <div className="port">
                            <span className="code">{flight?.to.code}</span>
                            <span className="time">{flight?.to.time}</span>
                            <span className="city">{flight?.to.city}</span>
                        </div>
                    </div>

                    <div className="ticket-footer">
                        <div className="class-info">
                            Class: <strong>{flight?.seatClass}</strong>
                        </div>
                        <div className="passenger-info">
                            Passenger: <strong>Guest User</strong>
                        </div>
                    </div>
                </div>
            </div>

            <div className="confirmation-actions">
                <button className="btn-primary" onClick={handleDownload}>
                    <Download size={18} /> Download Ticket
                </button>
                <Link to="/" className="home-link">Back to Home</Link>
            </div>
        </div>
    );
};

export default Confirmation;
