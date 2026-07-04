export default async function GetCompanyData({ id }) {
//   const apiKey = process.env.REQRES_API_KEY; // Server can use private env vars safely!
  
//   if (!apiKey) {
//     return <p style={{ color: 'red' }}>Error: API key is not configured on the server.</p>;
//   }

  try {
    const res = await fetch(`https://daydreamy-belkis-pietistical.ngrok-free.dev/api/v1/business/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true', 
        //'x-api-key': apiKey, // Safe to send from the server
      },
      // Optional: next: { revalidate: 60 } // Cache data for 60 seconds
    });

    if (!res.ok) {
      throw new Error(`Fetch failed with status ${res.status}`);
    }

    const companyData = await res.json();

    // Render your UI directly with the data
    return companyData; 
    // return (
    //   <div>
    //     <h1>Company Data for company ID: {companyData.businessid} {companyData.businessname}</h1>
    //     <pre style={{ whiteSpace: 'pre-wrap', textAlign: 'left' }}>
    //       {JSON.stringify(companyData, null, 2)}
    //     </pre>
    //     <h1>{companyData.title}</h1>
    //   </div>
    // );

  } catch (err) {
    return <p style={{ color: 'red' }}>Error: {err.message}</p>;
  }
}