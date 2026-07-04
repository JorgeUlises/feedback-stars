"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PostAssessmentData } from '../company/PostAssessmentData';

const ASSESSMENT_SCALE = {
  1: { label: "Deficiente", color: "#EF4444" },
  2: { label: "Malo", color: "#F59E0B" },
  3: { label: "Bueno", color: "#10B981" },
  4: { label: "Muy Bueno", color: "#88afed" },
  5: { label: "Excelente", color: "#3B82F6" }
};

export default function ChooseStars({ companyId }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const activeValue = hover || rating;

const handleRatingSelect = async (selectedRating) => {
  if (isSubmitting) return; 
  
  setRating(selectedRating);
  setHover(0); 
  setIsSubmitting(true);
  
  try {
    const result = await PostAssessmentData({ 
      rating: selectedRating, 
      businessid: companyId 
    });

    if (result?.success) {
      console.log("Rating saved!", result.data);
      router.push('/components/common/thanks');
    } else {
      console.error("Failed to save rating");
    }
  } catch (error) {
    console.error("Network or API Error occurred:", error);
    alert("Error de conexión al enviar la calificación.");
  } finally {
    // 🔥 This code ALWAYS runs, even if the API completely crashes, 
    // ensuring your stars turn back to normal color and unlock!
    setIsSubmitting(false);
  }
};

  return (
    <div style={{ 
      fontFamily: 'sans-serif', 
      maxWidth: '480px', 
      padding: '20px', 
      textAlign: 'center',
      position: 'relative', // Ensures isolation from surrounding elements
      zIndex: 9999,         // Forces the component above everything else on mobile
    }} className="h-fit">

      <p style={{ color: '#666', fontSize: '14px' }}>
        Seleccione un valor de 1 a 5 estrellas para evaluar su experiencia:
      </p>

      {/* Star Row Container */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '8px', 
        marginBottom: '16px', 
        position: 'relative', 
        zIndex: 10000,
      }}>
        {[1, 2, 3, 4, 5].map((starNumber) => {
          return (
            <div
              key={starNumber}
              
              // Safe Desktop Hover (Only if device supports real hover)
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover)').matches) {
                  setHover(starNumber);
                }
              }}
              onMouseLeave={() => setHover(0)}
              
              // Mobile touch execution (Bypasses all button glitches)
              onTouchEnd={(e) => {
                e.preventDefault();
                e.stopPropagation(); // Stops any parent layout container from blocking the click
                handleRatingSelect(starNumber);
              }}
              
              // Desktop fallback click
              onClick={(e) => {
                e.stopPropagation();
                handleRatingSelect(starNumber);
              }} 
              
              style={{
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontSize: '44px', 
                padding: '6px', 
                color: starNumber <= activeValue ? '#FFD700' : '#E0E0E0',
                transition: 'color 0.1s ease-in-out',
                touchAction: 'none', // Prevents phone scrolling routines from canceling the click action
                userSelect: 'none',
                WebkitUserSelect: 'none',
                WebkitTapHighlightColor: 'transparent',
                display: 'inline-block',
                opacity: isSubmitting ? 0.5 : 1, // Manually visualizes disable state safely
              }}
            >
              ★
            </div>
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
              Valor Seleccionado: {activeValue} / 5 - {companyId}
            </p>
          </div>
        ) : (
          <span style={{ color: '#aaa', fontStyle: 'italic' }}>No ha sido seleccionada una valoración</span>
        )}
      </div>
    </div>
  );
} 