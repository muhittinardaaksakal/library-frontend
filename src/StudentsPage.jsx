import React, { useEffect, useState } from 'react';
import API from './api';

function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await API.get('/students');
      setStudents(res.data);
      setTotalPages(Math.max(1, Math.ceil(res.data.length / pageSize)));
    } catch (err) {
      // handle error
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/students', { name, email });
      setName('');
      setEmail('');
      fetchStudents();
    } catch (err) {
      // handle error
    }
  };

  // Pagination logic
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedStudents = students.slice(startIndex, endIndex);

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <h2 className="page-title">Students</h2>
      <form onSubmit={handleSubmit} className="entity-form-row">
        <input
          className="form-input"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Name"
          required
        />
        <input
          className="form-input"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          required
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>
      {loading ? <div>Loading...</div> : (
        <div style={{ flex: 1 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {paginatedStudents.map(s => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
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

export default StudentsPage; 