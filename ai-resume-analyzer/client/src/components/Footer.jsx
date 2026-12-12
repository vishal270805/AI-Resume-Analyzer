import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">AI Resume Analyzer</div>
        <p className="footer-text">
          &copy; {currentYear} AI Resume Analyzer. Built for professionals and students. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
