import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentsPage from './StudentsPage';
import CategoriesPage from './CategoriesPage';
import BooksPage from './BooksPage';
import BorrowRecordsPage from './BorrowRecordsPage';
import AuthorsPage from './AuthorsPage';
import OverduePage from './OverduePage';
import BestsellersPage from './BestsellersPage.jsx';
const routePalette = [
  '#4f8cff', // Students
  '#43aa8b', // Categories
  '#f3722c', // Authors
  '#f94144', // Books
  '#577590'  // Borrow Records
];

function Home() {
  const routes = [
    { to: '/students', label: 'Students', color: routePalette[0] },
    { to: '/categories', label: 'Categories', color: routePalette[1] },
    { to: '/authors', label: 'Authors', color: routePalette[2] },
    { to: '/books', label: 'Books', color: routePalette[3] },
    { to: '/borrow-records', label: 'Borrow Records', color: routePalette[4] },
  ];

  return (
    <div className="home-fullscreen">
      <h1 className="library-header" >Library</h1>
      <div className="home-card-list">
      {routes.map(route => (  
      <Link to={route.to} key={route.to} className="home-card-link">
        <button className="home-card" style={{ background: route.color }}>
          {route.label}
        </button>
      </Link>
    ))}
      </div>
    </div>

  );
}


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/borrow-records" element={<BorrowRecordsPage />} />
        <Route path="/authors" element={<AuthorsPage />} />
        <Route path="/overdue" element={<OverduePage />} />
        <Route path="/bestsellers" element={<BestsellersPage />} />
      </Routes>
    </Router>
  );
}

export default App;
