import React from 'react';
import { Link } from 'react-router-dom';
import './EventsGrid.css';

const EventsGrid = ({ events }) => {
  if (!events || events.length === 0) {
    return (
      <section className="events-wrapper">
        <h2 className="section-heading">Sacred Events</h2>
        <div className="empty-state">
          <p>✨ No upcoming events scheduled. Please stay tuned for divine updates. ✨</p>
        </div>
      </section>
    );
  }

  return (
    <section className="events-wrapper">
      <div className="section-header">
        <h2 className="section-heading">Upcoming Sacred Events</h2>
        <div className="ornamental-line"></div>
      </div>
      
      <div className="events-masonry">
        {events.map((event, index) => {
          const eventDate = new Date(event.event_date);
          const isDateValid = !isNaN(eventDate.getTime());
          
          const day = isDateValid ? eventDate.getDate() : '??';
          const month = isDateValid 
            ? eventDate.toLocaleString('default', { month: 'short' }) 
            : 'N/A';

          return (
            <div 
              key={event.news_id || `${event.title}-${index}`} 
              className="temple-event-card"
            >
              <div className="event-visual">
                {/* Fallback image if event has no image_url */}
                <img 
                  src={event.image_url || 'https://images.unsplash.com/photo-1544015759-137fdf556bf1?q=80&w=800'} 
                  alt={event.title} 
                />
                <div className="sacred-date-badge">
                  <span className="badge-day">{day}</span>
                  <span className="badge-month">{month}</span>
                </div>
              </div>
              
              <div className="event-info-block">
                <h3 className="event-title">{event.title}</h3>
                <p className="event-summary">{event.description}</p>
                
                <div className="event-action">
                  <Link to="/events" className="divine-link">
                    View Celebration Details
                    <span className="arrow">→</span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default EventsGrid;
