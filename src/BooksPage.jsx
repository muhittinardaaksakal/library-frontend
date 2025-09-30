import React, { useEffect, useState } from 'react';
import API from './api';

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [isbn, setIsbn] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [categoryIds, setCategoryIds] = useState(''); // comma-separated string
  const [stock, setStock] = useState(1);
  const [loading, setLoading] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', isbn: '', authorId: '', categoryIds: '', stock: 1 });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await API.get('/books');
      setBooks(res.data);
      setTotalPages(Math.max(1, Math.ceil(res.data.length / pageSize)));
    } catch (err) {
      // handle error
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/books', {
        title,
        isbn,
        authorId: authorId ? Number(authorId) : null,
        categoryIds: categoryIds.split(',').map(id => Number(id.trim())).filter(id => !isNaN(id)),
        stock: Number(stock)
      });
      setTitle('');
      setIsbn('');
      setAuthorId('');
      setCategoryIds('');
      setStock(1);
      fetchBooks();
      setCurrentPage(1);
    } catch (err) {
      // handle error
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/books/${id}`);
      fetchBooks();
      setCurrentPage(1);
    } catch (err) {
      // handle error
    }
  };

  const startEdit = (book) => {
    setEditingBookId(book.id);
    setEditForm({
      title: book.title,
      isbn: book.isbn,
      authorId: book.authorId || '',
      categoryIds: (book.categoryIds || []).join(', '),
      stock: book.stock
    });
  };

  const cancelEdit = () => {
    setEditingBookId(null);
    setEditForm({ title: '', isbn: '', authorId: '', categoryIds: '', stock: 1 });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(f => ({ ...f, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/books/${editingBookId}`, {
        title: editForm.title,
        isbn: editForm.isbn,
        authorId: Number(editForm.authorId),
        categoryIds: editForm.categoryIds.split(',').map(id => Number(id.trim())),
        stock: Number(editForm.stock)
      });
      setEditingBookId(null);
      setEditForm({ title: '', isbn: '', authorId: '', categoryIds: '', stock: 1 });
      fetchBooks();
      setCurrentPage(1);
    } catch (err) {
      // handle error
    }
  };

  // Helper to get author name or ID
  const getAuthor = (b) => b.authorName || (b.author && b.author.name) || b.authorId || '-';
  // Helper to get category names or IDs
  const getCategories = (b) => {
    if (b.categoryNames) return b.categoryNames.join(', ');
    if (b.categories && Array.isArray(b.categories)) return b.categories.map(c => c.name).join(', ');
    if (Array.isArray(b.categoryIds)) return b.categoryIds.join(', ');
    return '';
  };

  // Pagination logic
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedBooks = books.slice(startIndex, endIndex);

  return (
    <div className="page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <h2 className="page-title">Books</h2>
      <form onSubmit={handleSubmit} className="entity-form-row">
        <input
          className="form-input"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
          required
        />
        <input
          className="form-input"
          value={isbn}
          onChange={e => setIsbn(e.target.value)}
          placeholder="ISBN"
          required
        />
        <input
          className="form-input"
          value={authorId}
          onChange={e => setAuthorId(e.target.value)}
          placeholder="Author ID"
          required
        />
        <input
          className="form-input"
          value={categoryIds}
          onChange={e => setCategoryIds(e.target.value)}
          placeholder="Category IDs (comma separated)"
          required
        />
        <input
          className="form-input"
          type="number"
          min="1"
          value={stock}
          onChange={e => setStock(e.target.value)}
          placeholder="Stock"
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
                <th>Title</th>
                <th>ISBN</th>
                <th>Author</th>
                <th>Stock</th>
                <th>Categories</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {paginatedBooks.map(b => (
                <React.Fragment key={b.id}>
                  <tr>
                    <td>{b.title}</td>
                    <td>{b.isbn}</td>
                    <td>{getAuthor(b)}</td>
                    <td>{b.stock}</td>
                    <td>{getCategories(b)}</td>
                    <td>
                      <button
                        className="delete-btn"
                        title="Delete Book"
                        onClick={() => handleDelete(b.id)}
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
                      <button
                        className="update-btn"
                        title="Update Book"
                        onClick={() => startEdit(b)}
                        style={{
                          background: '#ffb300',
                          color: '#fff',
                          fontWeight: 600,
                          border: 'none',
                          borderRadius: 10,
                          padding: '10px 20px',
                          fontSize: '1rem',
                          cursor: 'pointer',
                          marginLeft: 8,
                          boxShadow: '0 2px 8px rgba(255,179,0,0.10)',
                          transition: 'background 0.18s, box-shadow 0.18s',
                        }}
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                  {editingBookId === b.id && (
                    <tr>
                      <td colSpan={6}>
                        <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                          <input
                            className="form-input"
                            name="title"
                            value={editForm.title}
                            onChange={handleEditChange}
                            placeholder="Title"
                            required
                          />
                          <input
                            className="form-input"
                            name="isbn"
                            value={editForm.isbn}
                            onChange={handleEditChange}
                            placeholder="ISBN"
                            required
                          />
                          <input
                            className="form-input"
                            name="authorId"
                            value={editForm.authorId}
                            onChange={handleEditChange}
                            placeholder="Author ID"
                            required
                          />
                          <input
                            className="form-input"
                            name="categoryIds"
                            value={editForm.categoryIds}
                            onChange={handleEditChange}
                            placeholder="Category IDs (comma separated)"
                            required
                          />
                          <input
                            className="form-input"
                            name="stock"
                            type="number"
                            min="1"
                            value={editForm.stock}
                            onChange={handleEditChange}
                            placeholder="Stock"
                            required
                          />
                          <button type="submit" className="add-btn" style={{ minWidth: 80, height: 44 }}>Save</button>
                          <button
                            type="button"
                            className="cancel-btn"
                            style={{
                              minWidth: 80,
                              height: 44,
                              marginLeft: 8,
                              background: '#f94144',
                              color: '#fff',
                              fontWeight: 600,
                              border: 'none',
                              borderRadius: 10,
                              fontSize: '1rem',
                              cursor: 'pointer',
                              boxShadow: '0 2px 8px rgba(249,65,68,0.10)',
                              transition: 'background 0.18s, box-shadow 0.18s',
                            }}
                            onClick={cancelEdit}
                            onMouseOver={e => e.currentTarget.style.background = '#c82333'}
                            onMouseOut={e => e.currentTarget.style.background = '#f94144'}
                          >
                            Cancel
                          </button>
                        </form>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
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

export default BooksPage; 