// src/pages/Home.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

import 'bootstrap/dist/css/bootstrap.min.css';
import ProfileCard from '../components/ProfileCard';

function Beauty() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3000/api/products')
      .then((res) => {
        const beautyProfiles = res.data.filter(profile => profile.category === 'beauty'); // ✅ filter beauty
        setProfiles(beautyProfiles);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container">
      <div className="row my-4">
        {profiles.map((item, index) => (
          <ProfileCard 
            key={item._id || `${item.heading || item.name}-${index}`}
            data={item} 
          />
        ))}
      </div>
    </div>
  );
}

export default Beauty;
