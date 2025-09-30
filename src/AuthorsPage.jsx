import React, { useEffect, useState } from 'react';
import API from './api';

function AuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [name, setName] = useState('');
  const [nationality, setNationality] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [totalPages, setTotalPages] = useState(1);
  const paginatedAuthors = authors.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const fetchAuthors = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await API.get('/authors');
      setAuthors(res.data);
      setTotalPages(Math.max(1, Math.ceil(res.data.length / itemsPerPage)));
    } catch (err) {
      setError('Failed to fetch authors');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await API.post('/authors', { name, nationality });
      setName('');
      setNationality('');
      fetchAuthors();
    } catch (err) {
      setError('Failed to add author');
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/authors/${id}`);
      fetchAuthors();
    } catch (err) {
      setError('Failed to delete author');
    }
  };

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <h2 className="page-title">Authors</h2>
      <form onSubmit={handleSubmit} className="entity-form-row">
        <input
          className="form-input"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Author Name"
          required
        />
        <input
          className="form-input"
          value={nationality}
          onChange={e => setNationality(e.target.value)}
          placeholder="Nationality"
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
                <th>Nationality</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {paginatedAuthors.map(a => (
                <tr key={a.id}>
                  <td>{a.name}</td>
                  <td>{a.nationality || '-'}</td>
                  <td>
                    <button
                      className="delete-btn"
                      title="Delete Author"
                      onClick={() => handleDelete(a.id)}
                      style={{
                        background: '#e63946',
                        color: '#fff',
                        fontWeight: 600,
                        border: 'none',
                        borderRadius: 10,
                        padding: '10px 20px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(230,57,70,0.10)',
                        transition: 'background 0.18s, box-shadow 0.18s',
                      }}
                    >
                      Delete
                    </button>
                  </td>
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

export default AuthorsPage; 