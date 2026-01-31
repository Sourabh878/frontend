import React from 'react';
import './Home.css';

function AnnouncementTicker({ message }) {
  // Check if message exists and has items
  const hasAnnouncements = Array.isArray(message) && message.length > 0;

  // if (hasAnnouncements) {
  //   console.log("Announcement titles received:", message.map(m => m.title));
  // } else {
  //   console.log("No announcements found or message is not an array.");
  // }

  return (
    <div className="announcement-ticker">
      <div className="ticker-wrapper">
        {hasAnnouncements ? (
          <>
            {/* First set of announcements */}
            {message.map((ann, index) => (
              <span key={`orig-${index}`} className="ticker-item">
                ✨ {ann.title} ✨
              </span>
            ))}
            {/* Duplicate set for seamless infinite loop */}
            {message.map((ann, index) => (
              <span key={`dup-${index}`} className="ticker-item">
                ✨ {ann.title} ✨
              </span>
            ))}
          </>
        ) : (
          <span className="ticker-item">✨ Welcome to the Temple ✨</span>
        )}
      </div>
    </div>
  );
}

export default AnnouncementTicker;