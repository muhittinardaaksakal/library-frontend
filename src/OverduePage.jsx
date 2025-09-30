import React, { useEffect, useState } from 'react';
import API from './api';

function OverduePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOverdue = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await API.get('/borrow/overdue');
        setRecords(res.data);
      } catch (err) {
        setError('Failed to fetch overdue records');
      }
      setLoading(false);
    };
    fetchOverdue();
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">Overdue Records</h2>
      {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
      {loading ? <div>Loading...</div> : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Book</th>
              <th>Author</th>
              <th>Borrow Date</th>
              <th>Return Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, index) => (
              <tr key={index}>
                <td>{r.studentName}</td>
                <td>{r.bookTitle}</td>
                <td>{r.authorName}</td>
                <td>{r.borrowDate}</td>
                <td>{r.returnDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default OverduePage; 