import React, { useEffect, useState } from 'react';
import API from './api';

function BestsellersPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBestsellers = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await API.get('/borrow/bestsellers');
        setBooks(res.data);
      } catch (err) {
        setError('Failed to fetch bestsellers');
      }
      setLoading(false);
    };
    fetchBestsellers();
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">Bestsellers</h2>
      {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
      {loading ? <div>Loading...</div> : (
        <ul style={{ fontSize: '1.2rem', color: '#fff', listStyle: 'disc inside', marginTop: 24 }}>
          {books.length === 0 && <li>No bestsellers found.</li>}
          {books.map((title, idx) => (
            <li key={idx}>{title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BestsellersPage; 