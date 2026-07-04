'use client'
import { useEffect, useState, useRef } from 'react';

export default function GetContactData({ id }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasFetched = useRef(false);

  
  useEffect(() => {
    if (hasFetched.current) {
      return;
    }
    hasFetched.current = true;

    const apiKey = process.env.NEXT_PUBLIC_REQRES_API_KEY;
    if (!apiKey) {
      setError('API key is not defined. Set NEXT_PUBLIC_REQRES_API_KEY in .env or .env.local.');
      setLoading(false);
      return;
    }

    let isCanceled = false;
    setLoading(true);

    // fetch('https://reqres.in/api/users', {
    //   method: 'GET',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'x-api-key': apiKey,
    //   },
    // })

        fetch('/api/proxy/contact/', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true'  // This avoid the ngrok warning page 
        // 'x-api-key': apiKey,
      },
    })
      .then((res) => {

        if (!res.ok) {
          throw new Error(`Fetch failed with status ${res.status}`);
        }
        console.log(`res.json() =   ${res}`)
        return res.json();
      })
      .then((data) => {
                            console.log(`UBICACION 6 `, data.email )
        if (!isCanceled) {
          setUserData(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!isCanceled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isCanceled = true;
    };
  }, [id]);

  if (loading) {
    return <p>Loading contact data...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Contact Data for ID: {userData.contactid}  {userData.contactname}</h1>
      <pre style={{ whiteSpace: 'pre-wrap', textAlign: 'left' }}>
        {JSON.stringify(userData, null, 2)}
      </pre>
      <h1>{userData.email}</h1>
    </div>

    
  );
}


