import React from 'react';
import { useParams } from 'react-router-dom';
import DoctorDashboard from './Dashboard/DoctorDashboard';
import AdminDashboard from './Dashboard/AdminDashboard';
import CareCoordination from './components/CareCoordination';

const DashboardRouter = () => {
  const { role } = useParams();

  if (role === 'doctor') {
    return (
      <>
        <DoctorDashboard />
        <CareCoordination />
      </>
    );
  }

  if (role === 'admin') {
    return <AdminDashboard />;
  }

  return <p>Invalid role</p>;
};

export default DashboardRouter;
