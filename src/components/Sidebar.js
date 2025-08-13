import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  
  return (
    <div style={{
      width: '200px',
      backgroundColor: '#f1f1f1',
      height: '100vh',
      padding: '20px'
    }}>
      <h2>IMS Menu</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/stock-logs">Stock Logs</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
