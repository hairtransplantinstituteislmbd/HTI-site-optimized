
// import React, { useState, useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { galleryData } from '../galleryData';
// import './Gallery.css';

// const ComparisonSlider = ({ item, detailLink }) => {
//   const [sliderPos, setSliderPos] = useState(50);
//   const containerRef = useRef(null);

//   const handleMove = (e) => {
//     if (!containerRef.current) return;

//     const rect = containerRef.current.getBoundingClientRect();

//     const x = e.type.includes('touch')
//       ? e.touches[0].clientX
//       : e.clientX;

//     const offsetX = x - rect.left;

//     const percentage = Math.max(
//       0,
//       Math.min(100, (offsetX / rect.width) * 100)
//     );

//     setSliderPos(percentage);
//   };

//   return (
//     <div className="gallery-card">

//       <div className="card-tag">
//         {item.type}
//       </div>

//       <div
//         className="slider-container"
//         ref={containerRef}
//         onMouseMove={handleMove}
//         onTouchMove={handleMove}
//       >

//         {/* AFTER IMAGE */}
//         <div className="img-wrapper after">
//           <img
//             src={item.after}
//             alt="After hair transplant"
//             loading="lazy"
//           />

//           <div className="img-label after">
//             AFTER
//           </div>
//         </div>

//         {/* BEFORE IMAGE */}
//         <div
//           className="img-wrapper before"
//           style={{
//             clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
//           }}
//         >
//           <img
//             src={item.before}
//             alt="Before hair transplant"
//             loading="lazy"
//           />

//           <div className="img-label before">
//             BEFORE
//           </div>
//         </div>

//         {/* SLIDER HANDLE */}
//         <div
//           className="slider-bar"
//           style={{ left: `${sliderPos}%` }}
//         >
//           <div className="slider-button">

//             <svg
//               viewBox="0 0 24 24"
//               width="18"
//               height="18"
//               stroke="currentColor"
//               strokeWidth="4"
//               fill="none"
//             >
//               <path d="M15 18l-6-6 6-6" />
//             </svg>

//             <svg
//               viewBox="0 0 24 24"
//               width="18"
//               height="18"
//               stroke="currentColor"
//               strokeWidth="4"
//               fill="none"
//             >
//               <path d="M9 18l6-6-6-6" />
//             </svg>

//           </div>
//         </div>

//       </div>

//       {/* CARD META */}
//       <div className="card-meta">

//         <h4>H.T.I Clinical Result</h4>

//         {detailLink && (
//           <Link
//             to={detailLink}
//             className="see-more-link"
//           >
//             See More →
//           </Link>
//         )}

//       </div>

//     </div>
//   );
// };


// const Gallery = () => {

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const allImages = [
//     ...galleryData["hair-loss"].images.map(img => ({
//       ...img,
//       type: "Hair Loss"
//     })),

//     ...galleryData["hairline-lowering"].images.map(img => ({
//       ...img,
//       type: "Hairline Lowering"
//     }))
//   ];

//   /*
//     Gallery patients ke routes
//     ResultsSection ke routes ki tarah
//   */
//   const patientLinks = [
//     "/patient-details/zaeem-ahmed",
//     "/patient-details/masab-anwar",
//     "/patient-details/muhammad-saad",
//     "/patient-details/patient-4",
//     "/patient-details/wajahat-ch",
//     "/patient-details/rashid-janjua",
//     "/patient-details/patient-7",
//     "/patient-details/patient-8",
//     "/patient-details/patient-9",
//     "/patient-details/patient-10",
//     "/patient-details/patient-11",
//     "/patient-details/patient-12",
//     "/patient-details/patient-13",
//     "/patient-details/patient-14",
//     "/patient-details/patient-15"
//   ];

//   return (
//     <div className="gallery-view">

//       <header className="gallery-intro">

//         <h1>
//           Transformation Gallery
//         </h1>

//         <div className="gold-divider center"></div>

//       </header>

//       <div className="gallery-grid">

//         {allImages.map((item, idx) => {

//           // Har card ka apna detail page
//           const link = patientLinks[idx];

//           return (
//             <ComparisonSlider
//               key={idx}
//               item={item}
//               detailLink={link}
//             />
//           );

//         })}

//       </div>

//     </div>
//   );
// };

// export default Gallery;
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { galleryData } from '../galleryData';
import './Gallery.css';

import ZaeemBefore from '../Images/Cricketerdata/1.webp';
import ZaeemAfter from '../Images/Cricketerdata/2.webp';

import MasabBefore from '../Images/Masab Anwar FUE Before.webp';
import MasabAfter from '../Images/Masab Anwar FUE After.webp';

import SaadBefore from '../Images/Muhammad Saad Before.webp';
import SaadAfter from '../Images/Muhammad Saad After.webp';

import NaveedBefore from '../Images/Naveed Malik Before.webp';
import NaveedAfter from '../Images/Naveed Malik After.webp';

import ChWajahatBefore from '../Images/Ch Wajahat FUE After.webp';
import ChWajahatAfter from '../Images/Ch Wajahat FUE Before.webp';

import RashidBefore from '../Images/Rashid Janjua FUE Before.webp';
import RashidAfter from '../Images/Rashid Janjua FUE After.webp';


const ComparisonSlider = ({ item, detailLink }) => {

  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {

    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const x = e.type.includes('touch')
      ? e.touches[0].clientX
      : e.clientX;

    const offsetX = x - rect.left;

    const percentage = Math.max(
      0,
      Math.min(100, (offsetX / rect.width) * 100)
    );

    setSliderPos(percentage);
  };


  return (
    <div className="gallery-card">

      <div className="card-tag">
        {item.type}
      </div>


      <div
        className="slider-container"
        ref={containerRef}
        onMouseMove={handleMove}
        onTouchMove={handleMove}
      >

        <div className="img-wrapper after">

          <img
            src={item.after}
            alt="After hair transplant"
            loading="lazy"
          />

          <div className="img-label after">
            AFTER
          </div>

        </div>


        <div
          className="img-wrapper before"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
          }}
        >

          <img
            src={item.before}
            alt="Before hair transplant"
            loading="lazy"
          />

          <div className="img-label before">
            BEFORE
          </div>

        </div>


        <div
          className="slider-bar"
          style={{
            left: `${sliderPos}%`
          }}
        >

          <div className="slider-button">

            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>

            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>

          </div>

        </div>

      </div>


      <div className="card-meta">

        <h4>
          H.T.I Clinical Result
        </h4>


        
        <Link
  to={detailLink}
  className="see-more-link"
>
  See More →
</Link>

      </div>

    </div>
  );
};



const Gallery = () => {

  // =====================================================
  // FIRST 6 - EXACT SAME AS RESULTS SECTION
  // =====================================================

  const firstSixPatients = [

    {
      id: 'zaeem',
      before: ZaeemBefore,
      after: ZaeemAfter,
      type: 'FUE',
      detailLink: '/patient-details/zaeem-ahmed'
    },

    {
      id: 'masab',
      before: MasabBefore,
      after: MasabAfter,
      type: 'FUE',
      detailLink: '/patient-details/masab-anwar'
    },

    {
      id: 'saad',
      before: SaadBefore,
      after: SaadAfter,
      type: 'Combo(FUE+FUT)',
      detailLink: '/patient-details/muhammad-saad'
    },

    {
      id: 'naveed',
      before: NaveedBefore,
      after: NaveedAfter,
      type: 'Combo(FUE+FUT)',
      detailLink: '/patient-details/patient-4'
    },

    {
      id: 'wajahat',
      before: ChWajahatBefore,
      after: ChWajahatAfter,
      type: 'FUT',
      detailLink: '/patient-details/wajahat-ch'
    },

    {
      id: 'rashid',
      before: RashidBefore,
      after: RashidAfter,
      type: 'FUE',
      detailLink: '/patient-details/rashid-janjua'
    }

  ];


  // =====================================================
  // BAQI GALLERY PATIENTS
  // HAR PATIENT KA APNA DETAIL LINK
  // =====================================================

  const remainingGalleryImages = [

    // NEW PATIENT 1
    {
      ...galleryData['hair-loss'].images[4],
      id: 'newpat-1',
  type: 'FUE',
  detailLink: '/patient-details/newpat-1'
    },

    // NEW PATIENT 2
    // {
    //   ...galleryData['hair-loss'].images[5],
    //   id: 'newpat-2',
    //   type: 'Hair Loss',
    //   detailLink: '/patient-details/newpat-2'
    // },

    // NEW PATIENT 3
    {
      ...galleryData['hair-loss'].images[6],
      id: 'newpat-3',
      type: 'FUE',
      detailLink: '/patient-details/newpat-3'
    },


    // SUFIAN NAEEM
    {
      ...galleryData['hairline-lowering'].images[2],
      id: 'sufian-naeem',
  type: 'Combo(FUE+FUT)',
  detailLink: '/patient-details/sufian-naeem'
    },


    // ZAIN UL ABDIN
    {
      ...galleryData['hairline-lowering'].images[3],
       id: 'zain-ul-abdin',
  type: 'FUE',
  detailLink: '/patient-details/zain-ul-abdin'
    },


    // NEW PATIENT 4
    {
      ...galleryData['hairline-lowering'].images[4],
       id: 'newpat-4',
  type: 'FUE',
  detailLink: '/patient-details/newpat-4'
    },


    // NEW PATIENT 5
   


    // NEW PATIENT 6
    {
      ...galleryData['hairline-lowering'].images[6],
      id: 'newpat-6',
      type: 'FUE',
      detailLink: '/patient-details/newpat-6'
    },


    // NEW PATIENT 7
    {
      ...galleryData['hairline-lowering'].images[7],
      id: 'abdullah',
      type: 'FUT',
     detailLink: '/patient-details/abdullah'
    }

  ];


  // =====================================================
  // ALL GALLERY
  // FIRST 6 + BAQI SAB
  // =====================================================

  const allGalleryImages = [
    ...firstSixPatients,
    ...remainingGalleryImages
  ];


  return (
    <section className="gallery-section">

      <div className="gallery-container">

        <div className="gallery-grid">

          {allGalleryImages.map((item, index) => (

            <ComparisonSlider
              key={item.id || `gallery-${index}`}
              item={item}
              detailLink={item.detailLink}
            />

          ))}

        </div>

      </div>

    </section>
  );
};


export default Gallery;