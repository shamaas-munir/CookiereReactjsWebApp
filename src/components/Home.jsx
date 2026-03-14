import { useEffect } from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
  useEffect(() => {
    const cookies = document.querySelectorAll('.cookie-item');
    let activeCookie = null;
    let isDragging = false;
    let initialX, initialY, currentX, currentY;
    const mouseDownHandlers = [];

    const handleMouseMove = (e) => {
      if (!isDragging || !activeCookie) return;
      
      e.preventDefault();

      const dx = e.clientX - initialX;
      const dy = e.clientY - initialY;
      
      const newX = currentX + dx;
      const newY = currentY + dy;

      activeCookie.style.left = `${newX}px`;
      activeCookie.style.top = `${newY}px`;
    };

    const handleMouseUp = () => {
      if (isDragging && activeCookie) {
        // Update current position for the next drag
        currentX = parseInt(activeCookie.style.left, 10);
        currentY = parseInt(activeCookie.style.top, 10);

        isDragging = false;
        activeCookie.classList.remove('dragging');
        activeCookie = null;
      }
    };

    cookies.forEach(cookie => {
      const handleMouseDown = (e) => {
        isDragging = true;
        activeCookie = cookie;
        cookie.classList.add('dragging');

        initialX = e.clientX;
        initialY = e.clientY;

        const computedStyle = window.getComputedStyle(cookie);
        currentX = parseInt(computedStyle.left, 10) || 0;
        currentY = parseInt(computedStyle.top, 10) || 0;
      };

      cookie.addEventListener('mousedown', handleMouseDown);
      mouseDownHandlers.push({ cookie, handler: handleMouseDown });
    });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      mouseDownHandlers.forEach(({ cookie, handler }) => {
        cookie.removeEventListener('mousedown', handler);
      });
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      <section className="d-flex justify-content-center align-items-center w-100 overflow-hidden hero">
        <div className="circle">
          <video autoPlay loop muted playsInline>
            <source
              src="https://cdn.pixabay.com/video/2015/08/08/66-135732262_large.mp4#t=12"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="hero-text position-absolute start-50 translate-middle text-center">
          Cookiere
        </div>
      </section>

      <hr />

      <div className="cookie-stage-container">
        <h2 className="stage-title">Want Cookies Now?</h2>
        <a style={{ zIndex: 10000 }} href="registration.html">
          <button type="button" className="cstm-btn drk">
            Contact Us
          </button>
        </a>
        <p className="sub-text">
          What will you add to your box? <br />
          (Click & drag cookies)
        </p>

        <img src="/boxCookie.png" className="center-box" id="cookie-box" alt="Cookie Box" />
        <img src="/pistaFront.png" className="cookie-item" id="cookie-a" />
        <img src="/walnut.png" className="cookie-item" id="cookie-b" />
        <img src="/velvetFront.png" className="cookie-item" id="cookie-c" />
        <img src="/frontcaramel.png" className="cookie-item" id="cookie-d" />
        <img src="/walnut.png" className="cookie-item" id="cookie-e" />
        <img src="/pistaFront.png" className="cookie-item" id="cookie-f" />
      </div>

      <hr />

      <section className="store-info-section">
        <div className="info-container">
          <div className="info-column location">
            <h2>Location</h2>
            <p>University of Central Punjab</p>
            <p>Johar Town, Lahore</p>
            <p>5000</p>
            <a href="#" className="view-map-link">
              View on map →
            </a>
          </div>

          <div className="info-column hours">
            <h2>Hours</h2>
            <div className="day-time">
              <h3>Monday - Thursday</h3>
              <p>10:00am - 10:00pm</p>
            </div>
            <div className="day-time">
              <h3>Friday - Saturday</h3>
              <p>10:00am - 12:00am</p>
            </div>
            <div className="day-time">
              <h3>Sunday</h3>
              <p>10:00am - 9:00pm</p>
            </div>
          </div>

          <div className="info-column contact">
            <h2>Contact</h2>
            <p>(+92) 330-1000</p>
            <a href="mailto:hello@donutshop.com" className="email-link">
              hello@cookiere.com
            </a>
            <Link to="/Api">
              <button type="button" className="cstm-btn drk">
                Api
              </button>
            </Link>
          </div>
        </div>
      </section>

      <hr />
    </>
  );
};

export default Home;
