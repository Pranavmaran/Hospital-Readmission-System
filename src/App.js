import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './LoginPage';
import DashboardRouter from './DashboardRouter';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard/:role" element={<DashboardRouter />} />
      </Routes>
    </Router>
  );
}

export default App;
