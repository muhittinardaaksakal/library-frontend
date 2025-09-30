import React, { useEffect, useState } from 'react';
import API from './api';
import { useNavigate } from 'react-router-dom';

function BorrowRecordsPage() {
  const [records, setRecords] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [bookIds, setBookIds] = useState(''); // comma-separated string
  // Remove borrowDate state
  const [returnDate, setReturnDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [studentSearchId, setStudentSearchId] = useState('');
  const [bookSearchId, setBookSearchId] = useState('');
  const [studentRecords, setStudentRecords] = useState([]);
  const [bookRecords, setBookRecords] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const fetchRecords = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await API.get('/borrow');
      setRecords(res.data);
      setTotalPages(Math.max(1, Math.ceil(res.data.length / pageSize)));
    } catch (err) {
      setError('Failed to fetch records: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        studentId: Number(studentId),
        bookIds: bookIds.split(',').map(id => Number(id.trim())).filter(id => !isNaN(id)),
        returnDate
      };
      await API.post('/borrow', payload);
      setStudentId('');
      setBookIds('');
      setReturnDate('');
      fetchRecords();
    } catch (err) {
      setError('Failed to borrow book: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleReturn = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await API.put(`/borrow/return/${id}`);
      fetchRecords();
    } catch (err) {
      setError('Failed to return book');
    }
    setLoading(false);
  };

  const handleStudentSearch = async () => {
    setSearchLoading(true);
    setSearchError(null);
    try {
      const res = await API.get(`/borrow/student-borrow-info/${studentSearchId}`);
      setStudentRecords(res.data.bookTitles || []);
    } catch (err) {
      setSearchError('Failed to fetch student borrow info');
      setStudentRecords([]);
    }
    setSearchLoading(false);
  };

  const handleBookSearch = async () => {
    setSearchLoading(true);
    setSearchError(null);
    try {
      const res = await API.get(`/borrow/book-borrow-info/${bookSearchId}`);
      setBookRecords(res.data.studentNames || []);
    } catch (err) {
      setSearchError('Failed to fetch book borrow info');
      setBookRecords([]);
    }
    setSearchLoading(false);
  };

  // Pagination logic
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedRecords = records.slice(startIndex, endIndex);

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16, marginLeft: 32 }}>
          <button
            className="modern-nav-btn"
            onClick={() => navigate('/overdue')}
            style={{ background: '#f94144', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 10, padding: '12px 24px', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(249,65,68,0.10)' }}
          >
            Overdue Records
          </button>
          <button
            className="modern-nav-btn"
            onClick={() => navigate('/bestsellers')}
            style={{ background: '#43aa8b', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 10, padding: '12px 24px', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(67,170,139,0.10)' }}
          >
            Bestsellers
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16, marginRight: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <input
              className="form-input"
              style={{ width: 90, height: 32, fontSize: '1rem', padding: '4px 10px' }}
              type="number"
              min="1"
              placeholder="Student ID"
              value={studentSearchId}
              onChange={e => setStudentSearchId(e.target.value)}
            />
            <button
              style={{ background: '#577590', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 8, padding: '6px 14px', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(87,117,144,0.10)' }}
              onClick={handleStudentSearch}
              disabled={!studentSearchId || searchLoading}
            >
              Student
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              className="form-input"
              style={{ width: 90, height: 32, fontSize: '1rem', padding: '4px 10px' }}
              type="number"
              min="1"
              placeholder="Book ID"
              value={bookSearchId}
              onChange={e => setBookSearchId(e.target.value)}
            />
            <button
              style={{ background: '#f3722c', color: '#fff', fontWeight: 600, border: 'none', borderRadius: 8, padding: '6px 14px', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 1px 4px rgba(243,114,44,0.10)' }}
              onClick={handleBookSearch}
              disabled={!bookSearchId || searchLoading}
            >
              Book
            </button>
          </div>
        </div>
      </div>
      <h2 className="page-title" style={{ margin: 0 }}>Borrow Records</h2>
      <form onSubmit={handleSubmit} className="entity-form-row">
        <input
          className="form-input"
          value={studentId}
          onChange={e => setStudentId(e.target.value)}
          placeholder="Student ID"
          required
        />
        <input
          className="form-input"
          value={bookIds}
          onChange={e => setBookIds(e.target.value)}
          placeholder="Book IDs (comma separated)"
          required
        />
        {/* Only show returnDate input */}
        <input
          className="form-input-date"
          type="date"
          value={returnDate}
          onChange={e => setReturnDate(e.target.value)}
          required
        />
        <button type="submit" className="add-btn">
          <span className="checkmark">✔</span> Add
        </button>
      </form>
      {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
      {loading ? <div>Loading...</div> : (
        <div style={{ flex: 1 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>{studentRecords.length > 0 ? 'Book' : bookRecords.length > 0 ? 'Student' : 'Student'}</th>
                <th>{studentRecords.length > 0 ? 'Borrow Date' : bookRecords.length > 0 ? 'Borrow Date' : 'Book'}</th>
                <th>{studentRecords.length > 0 ? 'Return Date' : bookRecords.length > 0 ? 'Return Date' : 'Author'}</th>
                {studentRecords.length === 0 && bookRecords.length === 0 && <th>Borrow Date</th>}
                {studentRecords.length === 0 && bookRecords.length === 0 && <th>Return Date</th>}
                <th></th>
              </tr>
            </thead>
            <tbody>
              {(studentRecords.length > 0
                ? studentRecords.map((r, index) => (
                    <tr key={index}>
                      <td>{r.title}</td>
                      <td>{r.borrowDate}</td>
                      <td>{r.returnDate}</td>
                      <td></td>
                    </tr>
                  ))
                : bookRecords.length > 0
                ? bookRecords.map((r, index) => (
                    <tr key={index}>
                      <td>{r.name}</td>
                      <td>{r.borrowDate}</td>
                      <td>{r.returnDate}</td>
                      <td></td>
                    </tr>
                  ))
                : paginatedRecords.map((r, index) => (
                    <tr key={index}>
                      <td>{r.studentName}</td>
                      <td>{r.bookTitle}</td>
                      <td>{r.authorName}</td>
                      <td>{r.borrowDate}</td>
                      <td>{r.returnDate}</td>
                      <td>
                        <button
                          className="return-btn"
                          title="Return Book"
                          onClick={() => handleReturn(r.id || r.recordId)}
                          disabled={loading}
                          style={{
                            background: '#ff9800',
                            color: '#fff',
                            fontWeight: 600,
                            border: 'none',
                            borderRadius: 10,
                            padding: '10px 20px',
                            fontSize: '1rem',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            boxShadow: '0 2px 8px rgba(255,152,0,0.10)',
                            transition: 'background 0.18s, box-shadow 0.18s',
                          }}
                        >
                          Return
                        </button>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      )}
      {searchError && <div style={{ color: 'red', marginBottom: 10 }}>{searchError}</div>}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 20, 
        marginTop: 'auto',
        padding: '20px 0',
        borderTop: '1px solid #333'
      }}>
        <button 
          style={{ 
            width: 56, 
            height: 56, 
            background: currentPage === 1 ? '#555' : '#577590', 
            color: '#fff', 
            fontWeight: 700, 
            border: 'none', 
            borderRadius: '50%', 
            fontSize: '1.4rem', 
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer', 
            boxShadow: '0 4px 12px rgba(87,117,144,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            opacity: currentPage === 1 ? 0.5 : 1
          }} 
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} 
          disabled={currentPage === 1}
        >
          ←
        </button>
        <span style={{ 
          color: '#fff', 
          fontSize: '1.2rem', 
          fontWeight: 600, 
          minWidth: 140, 
          textAlign: 'center',
          background: '#333',
          padding: '12px 24px',
          borderRadius: '25px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}>
          Page {currentPage} of {totalPages}
        </span>
        <button 
          style={{ 
            width: 56, 
            height: 56, 
            background: currentPage === totalPages ? '#555' : '#43aa8b', 
            color: '#fff', 
            fontWeight: 700, 
            border: 'none', 
            borderRadius: '50%', 
            fontSize: '1.4rem', 
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', 
            boxShadow: '0 4px 12px rgba(67,170,139,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            opacity: currentPage === totalPages ? 0.5 : 1
          }} 
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} 
          disabled={currentPage === totalPages}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default BorrowRecordsPage; 