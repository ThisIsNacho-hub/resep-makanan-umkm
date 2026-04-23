import React, { useState } from 'react';

const Collapsible = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapsible-wrapper">
      <button className="collapsible-btn" onClick={() => setIsOpen(!isOpen)}>
        {title} <span>{isOpen ? '-' : '+'}</span>
      </button>
      <div className={`collapsible-content ${isOpen ? 'show' : ''}`}>
        <div className="content-inner">{children}</div>
      </div>
    </div>
  );
};

export default Collapsible;