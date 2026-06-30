import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const WorkerLayout = ({ title }) => {
  return (
    <div className="app">
      <Sidebar />
      <main>
        <Navbar title={title} />
        <div className="layout-content">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
};

export default WorkerLayout;

