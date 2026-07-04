"use client"
import React, { memo, useState } from 'react';
import GetContactData from '../company/GetContactData';
import Image from 'next/image';
import Carousel from '../common/Carousel';

const MemoGetContactData = memo(GetContactData);

// A small dictionary to map star numbers to text-based assessment values
const ASSESSMENT_SCALE = {
  1: { label: "Deficiente", color: "#EF4444" },      // Red
  2: { label: "Malo", color: "#F59E0B" },      // Orange
  3: { label: "Bueno", color: "#10B981" },      // Green
  4: { label: "Muy Bueno", color: "#88afed" }, // Blue
  5: { label: "Excelente", color: "#3B82F6" }  // Purple
};

export default function StarAssessment() {
  // 1. Keep track of the permanently selected rating (0 means unselected)
  const [rating, setRating] = useState(0);
  
  // 2. Keep track of temporary hover states to make the UI interactive>
  const [hover, setHover] = useState(0);

  // Determine which value to display (hover value takes priority over selected value)
  const activeValue = hover || rating;
  

  return (
    <div style={{ 
      fontFamily: 'sans-serif', 
      maxWidth: '480px', 
      padding: '20px', 
      border: '1px solid #e0e0e0', 
      borderRadius: '8px',
      textAlign: 'center',
    }} className="h-fit">

{/* <div className="flex justify-center w-full">
  <img src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/capy_1.jpeg
  " alt="image jpeg"
  style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
  />
</div>

<div className="flex justify-center w-full">
<img src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/capy_2.avif
" alt="Image avif"
style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
/>
</div>


<img src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/capy_3.webp
" alt="Image webp"
style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
/>

<img src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/capy_4.jpg
" alt="Image jpg"
style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
/>

<img src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/capy_5.jpg
" alt="Image jpg"
style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
/> */}



{/* <div className="flex justify-center w-full">
  <img src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/image_capy.png
  " alt="Company Logo 1"
  style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
  />
</div> */}


{/* 
<img 
    src="/logo/images/image_capy.png" 
    alt="Capybara from NestJS Backend 2" 
    style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
      />
 */}


<div style={{ position: 'relative', width: '400px', height: '300px' }}>
   <Image 
    src="/logo/images/image_capy.png" 
    alt="Logo 3" 
    width={500} 
    height={500} 
/> 

        {/* <Image 
          src="https://daydreamy-belkis-pietistical.ngrok-free.dev/public/images/image_capy.png" 
          alt="Capybara from NestJS Backend 4"
          fill
          unoptimized
          style={{ objectFit: 'cover'}}
        /> */}
      </div>

      <h3 className="text-3xl font-bold underline">Evalua tu Experiencia</h3>
      <p style={{ color: '#666', fontSize: '14px' }}>
        Seleccione un valor:
      </p>

      {/* Star Row Container */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
        {[1, 2, 3, 4, 5].map((starNumber) => {
          return (
            <button
              key={starNumber}
              type="button"
              // When hovered, update temporary state
              onMouseEnter={() => setHover(starNumber)}
              // When mouse leaves, reset temporary state
              onMouseLeave={() => setHover(0)}
              // When clicked, lock in the permanent rating
              onClick={() => setRating(starNumber)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '36px',
                padding: '0',
                // If the star index is less than or equal to activeValue, color it gold. Otherwise, grey.
                color: starNumber <= activeValue ? '#FFD700' : '#E0E0E0',
                transition: 'color 0.1s ease-in-out'
              }}
            >
              ★
            </button>
          );
        })}
      </div>

      {/* Dynamic Assessment Value Output */}
      <div style={{ minHeight: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {activeValue > 0 ? (
          <div>
            <span style={{ 
              fontWeight: 'bold', 
              fontSize: '18px', 
              color: ASSESSMENT_SCALE[activeValue].color 
            }}>
              {ASSESSMENT_SCALE[activeValue].label}
            </span>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#888' }}>
              Valor Seleccionado: {activeValue} / 5
            </p>
          </div>
        ) : (
          <span style={{ color: '#aaa', fontStyle: 'italic' }}>No ha sido seleccionada una valoración</span>
        )}
      </div>

      {/* Reset button shown only if a selection was made */}
      {rating > 0 && (
        <button 
          onClick={() => setRating(0)}
          style={{
            marginTop: '12px',
            fontSize: '12px',
            background: 'none',
            border: 'none',
            color: '#0066cc',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          Borrar Valoración
        </button>

      )}
      <div>
        <MemoGetContactData id={2} />
      </div>

      <Carousel />

    </div>
  );
}


