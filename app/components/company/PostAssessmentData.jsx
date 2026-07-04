export async function PostAssessmentData({ rating, businessid }) {
  const assessmentData = {
    stars: rating,                      
    businessid: businessid,          
    date: new Date().toISOString()   
  };

  try {
    const res = await fetch(`https://daydreamy-belkis-pietistical.ngrok-free.dev/api/v1/assessment/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true', 
      },
      body: JSON.stringify(assessmentData),
    });

    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error('Error posting assessment:', error);
    return { success: false, error };
  }
}