import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProfileCard from './components/ProfileCard';
import './Myntra clone.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const MyntraClone = () => {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [menProfiles, setMenProfiles] = useState([]);
  const [womenProfiles, setWomenProfiles] = useState([]);
  const [kidsProfiles, setKidsProfiles] = useState([]);
  const [beautyProfiles, setBeautyProfiles] = useState([]);
  const [footwearProfiles, setFootwearProfiles] = useState([]);

  const [selectedProfile, setSelectedProfile] = useState(null);

  const [visibleMenCount, setVisibleMenCount] = useState(4);
  const [visibleWomenCount, setVisibleWomenCount] = useState(4);
  const [visibleKidsCount, setVisibleKidsCount] = useState(4);
  const [visibleBeautyCount, setVisibleBeautyCount] = useState(4);
  const [visibleFootwearCount, setVisibleFootwearCount] = useState(4);

  const { id } = useParams();
  const navigate = useNavigate();

  // Authentication check
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoadingAuth(false);
      return;
    }

    axios
      .get('http://localhost:3000/api/auth', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error('Authentication failed:', err);
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
        window.dispatchEvent(new Event('userAuthChange'));
      })
      .finally(() => setLoadingAuth(false));
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/products'); // ✅ use Product model endpoint
        const men = res.data.filter((profile) => profile.gender === 'men');
        const women = res.data.filter((profile) => profile.gender === 'women');
        const kids = res.data.filter((profile) => profile.gender === 'kids');
        const beauty = res.data.filter((profile) => profile.category === 'beauty');
        const footwear = res.data.filter((profile) => profile.category === 'footwear');

        setMenProfiles(men);
        setWomenProfiles(women);
        setKidsProfiles(kids);
        setBeautyProfiles(beauty);
        setFootwearProfiles(footwear);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    };

    fetchProfiles();
  }, []);

  // Combine all for route-based selection
  const allProfiles = useMemo(
    () => [
      ...menProfiles,
      ...womenProfiles,
      ...kidsProfiles,
      ...beautyProfiles,
      ...footwearProfiles,
    ],
    [menProfiles, womenProfiles, kidsProfiles, beautyProfiles, footwearProfiles]
  );

  // Select profile by URL param
  useEffect(() => {
    if (id !== undefined) {
      const index = Number(id);
      if (!isNaN(index)) {
        setSelectedProfile(allProfiles[index] || null);
      }
    }
  }, [id, allProfiles]);

  // Load more handlers
  const handleLoadMoreMen = () => setVisibleMenCount((prev) => prev + 4);
  const handleLoadMoreWomen = () => setVisibleWomenCount((prev) => prev + 4);
  const handleLoadMoreKids = () => setVisibleKidsCount((prev) => prev + 4);
  const handleLoadMoreBeauty = () => setVisibleBeautyCount((prev) => prev + 4);
  const handleLoadMoreFootwear = () => setVisibleFootwearCount((prev) => prev + 4);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    setUser(null);
    window.dispatchEvent(new Event('userAuthChange'));
    navigate('/');
  };

  // Cart
  const handleCartAccess = () => {
    if (!user) {
      alert('Please log in to access your cart.');
      navigate('/login');
    } else {
      navigate('/cart');
    }
  };


  if (loadingAuth) return <div className="loading">Loading...</div>;
  if (id && !selectedProfile) return <p>Profile not found</p>;

  return (
    <>
      <img
        src="/images/ss1.jpg"
        alt="back logo"
        style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
      />
      <section className="hero"> <div className="hero-content"> {/* <h2>Summer Collection 2025</h2> <p>Up to 60% off on selected items</p> <button className="hero-btn" type="button">SHOP NOW</button> */} </div> </section>
      <main className="container">
        {/* MEN */}
        <img src="/images/ss2.jpg" alt="back logo" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        <section>
          <h2 className="section-title">
            Trending Men <span className="load-more-btn" onClick={handleLoadMoreMen}>View All</span>
          </h2>
          <div className="products">
            {menProfiles.slice(0, visibleMenCount).map((item, index) => (
              <ProfileCard
                key={item._id || index}
                data={item}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* WOMEN */}
        <img src="/images/ss1.webp" alt="back logo" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        <section>
          <h2 className="section-title">
            Trending Women <span className="load-more-btn" onClick={handleLoadMoreWomen}>View All</span>
          </h2>
          <div className="products">
            {womenProfiles.slice(0, visibleWomenCount).map((item, index) => (
              <ProfileCard key={item._id || index} data={item} index={index} />
            ))}
          </div>
        </section>

        {/* FOOTWEAR */}
        <img src="/images/ss3.jpg" alt="back logo" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        <section>
          <h2 className="section-title">
            Trending Footwear <span className="load-more-btn" onClick={handleLoadMoreFootwear}>View All</span>
          </h2>
          <div className="products">
            {footwearProfiles.slice(0, visibleFootwearCount).map((item, index) => (
              <ProfileCard key={item._id || index} data={item} index={index} />
            ))}
          </div>
        </section>

        {/* BEAUTY */}
        <img src="/images/ss4.jpg" alt="back logo" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        <section>
          <h2 className="section-title">
            Trending Beauty <span className="load-more-btn" onClick={handleLoadMoreBeauty}>View All</span>
          </h2>
          <div className="products">
            {beautyProfiles.slice(0, visibleBeautyCount).map((item, index) => (
              <ProfileCard key={item._id || index} data={item} index={index} />
            ))}
          </div>
        </section>

        {/* KIDS */}
        <img src="/images/ss5.jpg" alt="back logo" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        <section>
          <h2 className="section-title">
            Trending Kids <span className="load-more-btn" onClick={handleLoadMoreKids}>View All</span>
          </h2>
          <div className="products">
            {kidsProfiles.slice(0, visibleKidsCount).map((item, index) => (
              <ProfileCard key={item._id || index} data={item} index={index} />
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div className="footer-column">
            <h3><i className="fab fa-shopify" /> ONLINE SHOPPING</h3>
            <ul>
              <li><i className="fas fa-male" /> Men</li>
              <li><i className="fas fa-female" /> Women</li>
              <li><i className="fas fa-child" /> Kids</li>
              <li><i className="fas fa-shoe-prints" /> Footwear</li>
              <li><i className="fas fa-couch" /> Home & Living</li>
              <li><i className="fas fa-magic" /> Beauty</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3><i className="fas fa-user-shield" /> CUSTOMER POLICIES</h3>
            <ul>
              <li><i className="fas fa-headset" /> Contact Us</li>
              <li><i className="fas fa-question-circle" /> FAQ</li>
              <li><i className="fas fa-file-contract" /> T&C</li>
              <li><i className="fas fa-gavel" /> Terms Of Use</li>
              <li><i className="fas fa-shipping-fast" /> Track Orders</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3><i className="fab fa-google-play" /> EXPERIENCE STYLEHUB APP ON MOBILE</h3>
            <ul>
              <li><i className="fab fa-google-play" /> Google Play</li>
              <li><i className="fab fa-apple" /> App Store</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3><i className="fas fa-envelope-open-text" /> KEEP IN TOUCH</h3>
            <ul>
              <li><i className="fab fa-facebook" /> Facebook</li>
              <li><i className="fab fa-instagram" /> Instagram</li>
              <li><i className="fab fa-twitter" /> Twitter</li>
              <li><i className="fab fa-youtube" /> YouTube</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
};

export default MyntraClone;
