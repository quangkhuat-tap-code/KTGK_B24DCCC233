import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Blog Management</div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({ color: isActive ? 'blue' : 'black', textDecoration: 'none' })}
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/create"
            style={({ isActive }) => ({ color: isActive ? 'blue' : 'black', textDecoration: 'none' })}
          >
            Viết bài
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;