// frontend/src/components/BackToTop.js
import React, { useEffect, useState } from 'react';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.pageYOffset > 400);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return visible ? (
    <button
      onClick={scrollToTop}
      className="btn btn-primary position-fixed"
      style={{
        bottom: '30px',
        right: '30px',
        zIndex: 1000,
        borderRadius: '50%',
        width: '45px',
        height: '45px',
        fontSize: '20px',
      }}
      title="Back to top"
    >
      ↑
    </button>
  ) : null;
}

export default BackToTop;
