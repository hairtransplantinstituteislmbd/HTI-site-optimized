import React from 'react';
import { Link } from 'react-router-dom';

import './Fellowship.css';

import fellowshipBanner from '../Images/FellowshipISHRS.webp';

const Fellowship = () => {

  return (
    <div className="fellowship-page">

      {/* =========================================
          HERO
      ========================================= */}
    <section className="fellowship-hero">

  <img
    src={fellowshipBanner}
    alt="ISHRS Fellowship - Dr. Humayun"
    className="fellowship-hero-image"
  />

  {/* Apply Button (Top Center / Near Logo) */}
  <Link
    to="/contact"
    className="hero-apply-button"
    onClick={() => window.scrollTo(0, 0)}
  >
    Apply for Fellowship
  </Link>

  {/* Official ISHRS Button (Bottom Left Side) */}
  <a
    href="https://ishrs.org/physicians/fellowship-training-programs/"
    target="_blank"
    rel="noopener noreferrer"
    className="hero-ishrs-button"
  >
    Visit Official ISHRS
  </a>

</section>


      {/* =========================================
          DR. HUMAYUN & ISHRS FELLOWSHIP
      ========================================= */}
      <section className="fellowship-section humayun-fellowship-section">

        <div className="fellowship-container">

          <span className="section-label">
            DR. HUMAYUN & ISHRS
          </span>

          <h2>
            ISHRS Fellowship Training
          </h2>

          <p>
            Dr. Humayun combines world-class surgical training with
            decades of experience in hair restoration surgery. He is a
            Fellow of the International Society of Hair Restoration
            Surgery (FISHRS) and serves as an ISHRS-approved Fellowship
            Training Director in Islamabad, Pakistan.
          </p>

          <p>
            Through the ISHRS Fellowship Training Program, physicians
            receive structured education in the medical and surgical
            principles of hair restoration. The program covers areas
            including surgical anatomy, hair-loss diagnosis, treatment
            planning, and modern hair-restoration techniques.
          </p>

          <p>
            ISHRS Fellowship Training Programs are designed to develop
            the knowledge and surgical skills required to provide safe,
            aesthetically sound hair restoration care.
          </p>

          <a
            href="https://ishrs.org/physicians/fellowship-training-programs/"
            target="_blank"
            rel="noopener noreferrer"
            className="ishrs-button"
          >
            Learn More About ISHRS Fellowship
          </a>

        </div>
      </section>


      {/* =========================================
          ABOUT ISHRS
      ========================================= */}
      <section className="fellowship-section light-section">

        <div className="fellowship-container">

          <span className="section-label">
            ABOUT ISHRS
          </span>

          <h2>
            International Society of Hair Restoration Surgery
          </h2>

          <p>
            The International Society of Hair Restoration Surgery (ISHRS)
            is an international professional medical society dedicated
            to education, training, research, and the advancement of hair
            restoration surgery.
          </p>

          <p>
            The organization provides physicians with opportunities for
            continuing education, scientific exchange, professional
            development, surgical workshops, and specialized training
            in hair restoration.
          </p>

          <p>
            Among its educational initiatives is the ISHRS Fellowship
            Training Program, which provides structured training for
            physicians seeking advanced education in hair restoration
            surgery.
          </p>

          {/* Official ISHRS Button */}
          <div className="official-ishrs-wrapper">
            <a
              href="https://ishrs.org/physicians/fellowship-training-programs/"
              target="_blank"
              rel="noopener noreferrer"
              className="ishrs-button"
            >
              Visit Official ISHRS
            </a>
          </div>

        </div>
      </section>


      {/* =========================================
          WHAT IS FELLOWSHIP
      ========================================= */}
      <section className="fellowship-section">

        <div className="fellowship-container">

          <span className="section-label">
            THE FELLOWSHIP PROGRAM
          </span>

          <h2>
            What Is an ISHRS Fellowship?
          </h2>

          <p>
            The ISHRS Fellowship Training Program is designed to help
            physicians develop the medical and surgical skills required
            to practice safe and aesthetically sound hair restoration
            surgery.
          </p>

          <p>
            The training covers important areas including surgical
            anatomy, the physiology and pathophysiology of hair loss,
            diagnosis, treatment planning, and surgical techniques.
          </p>

          <p>
            The program provides fellows with a structured educational
            experience combining clinical training, surgical education,
            research, and professional development.
          </p>


          {/* PROGRAM HIGHLIGHTS */}
          <div className="program-highlights">

            <div className="program-highlight">

              <span className="highlight-number">
                01
              </span>

              <div>
                <h3>
                  Structured Training
                </h3>

                <p>
                  Formal education in the medical and surgical principles
                  of hair restoration.
                </p>
              </div>

            </div>


            <div className="program-highlight">

              <span className="highlight-number">
                02
              </span>

              <div>
                <h3>
                  Clinical Experience
                </h3>

                <p>
                  Fellows gain supervised experience through participation
                  in hair restoration cases and treatment planning.
                </p>
              </div>

            </div>


            <div className="program-highlight">

              <span className="highlight-number">
                03
              </span>

              <div>
                <h3>
                  Research & Education
                </h3>

                <p>
                  The program incorporates academic and research
                  components related to hair loss and hair restoration.
                </p>
              </div>

            </div>


            <div className="program-highlight">

              <span className="highlight-number">
                04
              </span>

              <div>
                <h3>
                  Professional Development
                </h3>

                <p>
                  Fellows develop the knowledge and skills needed for
                  responsible hair restoration practice.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          DR HUMAYUN AS TRAINING DIRECTOR
      ========================================= */}
      <section className="fellowship-section director-section">

        <div className="fellowship-container">

          <span className="section-label">
            FELLOWSHIP TRAINING DIRECTOR
          </span>

          <h2>
            Training the Next Generation of Hair Restoration Surgeons
          </h2>

          <p>
            As an ISHRS-approved Fellowship Training Director, Dr.
            Humayun contributes to the education and professional
            development of physicians pursuing specialized training
            in hair restoration surgery.
          </p>

          <p>
            Fellowship training provides physicians with the opportunity
            to learn through structured clinical experience, case
            evaluation, treatment planning, surgical education, and
            academic development under the guidance of an experienced
            program director.
          </p>

          <p>
            This educational role reflects the importance of continued
            professional learning and knowledge-sharing within the field
            of hair restoration surgery.
          </p>

        </div>
      </section>


      {/* =========================================
          AREAS OF TRAINING
      ========================================= */}
      <section className="fellowship-section light-section">

        <div className="fellowship-container">

          <span className="section-label">
            AREAS OF TRAINING
          </span>

          <h2>
            Core Areas of Hair Restoration Education
          </h2>

          <div className="fellowship-grid">

            <div className="fellowship-card">
              <div className="card-number">01</div>

              <h3>
                Diagnosis & Evaluation
              </h3>

              <p>
                Understanding different patterns and causes of hair loss,
                patient assessment, diagnosis, and appropriate treatment
                planning.
              </p>
            </div>


            <div className="fellowship-card">
              <div className="card-number">02</div>

              <h3>
                Surgical Anatomy
              </h3>

              <p>
                Developing an understanding of the relevant anatomy and
                biological principles involved in hair restoration surgery.
              </p>
            </div>


            <div className="fellowship-card">
              <div className="card-number">03</div>

              <h3>
                Hair Restoration Surgery
              </h3>

              <p>
                Education in surgical techniques and the principles used
                to design and perform appropriate hair restoration procedures.
              </p>
            </div>


            <div className="fellowship-card">
              <div className="card-number">04</div>

              <h3>
                Treatment Planning
              </h3>

              <p>
                Learning how to develop individualized treatment plans
                based on patient needs and hair-loss characteristics.
              </p>
            </div>


            <div className="fellowship-card">
              <div className="card-number">05</div>

              <h3>
                Clinical Experience
              </h3>

              <p>
                Fellows participate in clinical cases and treatment
                planning as part of their structured educational experience.
              </p>
            </div>


            <div className="fellowship-card">
              <div className="card-number">06</div>

              <h3>
                Research & Academic Development
              </h3>

              <p>
                Encouraging research and academic contribution to the
                growing body of knowledge in hair loss and hair restoration.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          PROGRAM STRUCTURE
      ========================================= */}
      <section className="fellowship-section">

        <div className="fellowship-container">

          <span className="section-label">
            PROGRAM STRUCTURE
          </span>

          <h2>
            A Structured Educational Experience
          </h2>

          <div className="structure-grid">

            <div className="structure-item">
              <strong>9–12</strong>
              <span>Months of Fellowship Training</span>
            </div>

            <div className="structure-item">
              <strong>70+</strong>
              <span>Minimum Cases per Fellow</span>
            </div>

            <div className="structure-item">
              <strong>01</strong>
              <span>Dedicated Training Environment</span>
            </div>

          </div>

          <p className="structure-note">
            ISHRS states that approved fellowship programs are generally
            9 to 12 months in duration and include a minimum caseload
            requirement of at least 70 cases per training fellow.
          </p>

        </div>
      </section>


      {/* =========================================
          PROFESSIONAL COMMITMENT
      ========================================= */}
      <section className="fellowship-section light-section">

        <div className="fellowship-container narrow-container">

          <span className="section-label">
            PROFESSIONAL COMMITMENT
          </span>

          <h2>
            Education, Experience & Knowledge Sharing
          </h2>

          <p>
            Hair restoration is a specialized field that continues to
            evolve through clinical experience, research, education, and
            advances in surgical techniques.
          </p>

          <p>
            Professional fellowship programs create an environment where
            physicians can develop their skills while learning from
            experienced practitioners and contributing to the continued
            advancement of hair restoration surgery.
          </p>

          <p>
            Dr. Humayun's role as an ISHRS Fellowship Training Director
            places education and professional knowledge-sharing alongside
            his clinical work in hair restoration.
          </p>

        </div>
      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}
      <section className="fellowship-cta">

        <div className="fellowship-container">

          <span>
            ISHRS FELLOWSHIP TRAINING
          </span>

          <h2>
            Advancing the Future of Hair Restoration
          </h2>

          <p>
            Through structured education, clinical experience, research,
            and professional mentorship, the ISHRS Fellowship Training
            Program supports the continued development of physicians in
            hair restoration surgery.
          </p>

          <div className="cta-buttons">

            <Link
              to="/contact"
              className="cta-apply-button"
              onClick={() => window.scrollTo(0, 0)}
            >
              Apply for Fellowship
            </Link>

            <a
              href="https://ishrs.org/physicians/fellowship-training-programs/"
              target="_blank"
              rel="noopener noreferrer"
              className="ishrs-button"
            >
              Visit Official ISHRS
            </a>

          </div>

        </div>
      </section>

    </div>
  );
};

export default Fellowship;