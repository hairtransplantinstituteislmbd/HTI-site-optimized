
import React, { useState, useEffect } from 'react';
import './MenuOverlay.css';
import { Link } from 'react-router-dom';
import { servicesData } from '../servicesData';
import { doctors } from '../doctorsData';

import Menutop1 from '../Images/Menutop1_opt.webp';
import Menutop2 from '../Images/Menutop2_opt.webp';
import Menutop3 from '../Images/Menutop3_opt.webp';

const img1 = Menutop1;
const img2 = Menutop2;
const img3 = Menutop3;

const MenuOverlay = ({ isOpen, onClose }) => {

  const [showServicesOnly, setShowServicesOnly] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowServicesOnly(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="menu-overlay">

      <div className="menu-scroll-wrapper">

        <div className="menu-content">

          {/* =====================================
              COLUMN 1 — MAIN NAVIGATION
          ===================================== */}

          {!showServicesOnly && (
            <div className="menu-column main-navigation-column">

              <div className="menu-image-container">
                <img loading="lazy" decoding="async"
                  src={img3}
                  alt="Main Navigation"
                />
              </div>

              <h2 className="menu-header">
                Main Navigation
              </h2>

              <ul className="menu-list">

                <li>
                  <Link
                    to="/"
                    onClick={onClose}
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/fellowship"
                    onClick={onClose}
                  >
                    Fellowship
                  </Link>
                </li>

                <li>
                  <Link
                    to="/gallery"
                    onClick={onClose}
                  >
                    Gallery
                  </Link>
                </li>

                <li>
                  <Link
                    to="/videos"
                    onClick={onClose}
                  >
                    Video
                  </Link>
                </li>

                <li>
                  <Link
                    to="/location"
                    onClick={onClose}
                  >
                    Location
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact"
                    onClick={onClose}
                  >
                    Contact
                  </Link>
                </li>

                <li>
                  <Link
                    to="/hair-transplant-cost-pakistan"
                    onClick={onClose}
                  >
                    Hair Transplant Cost
                  </Link>
                </li>

                <li>
                  <a
                    href="https://wa.me/923215000242"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>

              </ul>

            </div>
          )}

          {/* =====================================
              COLUMN 2 — ABOUT US
          ===================================== */}

          {!showServicesOnly && (
            <div className="menu-column">

              <div className="menu-image-container">
                <img loading="lazy" decoding="async"
                  src={img1}
                  alt="About Us"
                />
              </div>

              <h2 className="menu-header">
                About Us
              </h2>

              <ul className="menu-list">

                {doctors.map((doc) => (
                  <li key={doc.id}>
                    <Link
                      to={`/doctor/${doc.id}`}
                      onClick={onClose}
                    >
                      {doc.name}
                    </Link>
                  </li>
                ))}

                <li>
                  <Link
                    to="/location"
                    onClick={onClose}
                  >
                    HTI Office Location
                  </Link>
                </li>

              </ul>

            </div>
          )}

          {/* =====================================
              COLUMN 3 — HAIR RESTORATION
          ===================================== */}

          <div className="menu-column">

            {!showServicesOnly && (
              <div className="menu-image-container">
                <img loading="lazy" decoding="async"
                  src={img2}
                  alt="Hair Restoration"
                />
              </div>
            )}

            <h2 className="menu-header">
              Hair Restoration
            </h2>

            <ul className="menu-list">

              {servicesData.map((service) => (
                <li key={service.id}>

                  <Link
                    to={`/service/${service.id}`}
                    onClick={onClose}
                  >
                    {service.title}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

        </div>

        {/* =====================================
            VIEW ALL SERVICES
        ===================================== */}

        {!showServicesOnly && (
          <div className="menu-footer">

            <button
              className="view-all-services"
              onClick={() => setShowServicesOnly(true)}
            >
              VIEW ALL SERVICES
            </button>

          </div>
        )}

        <div className="menu-bottom-decoration"></div>

      </div>

      <div className="menu-bottom-fade"></div>

    </div>
  );
};

export default MenuOverlay;
