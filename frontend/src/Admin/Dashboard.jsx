import React from 'react';
import Adsidenav from '../Component/Adsidenav';

function Dashboard() {
  return (
    <div className="row dash">
      {/* Left Sidebar */}
      <div className="col-2 bg-dark text-white ">
        <Adsidenav />
      </div>

      {/* Right Content Area */}
      <div className="col-10 bg-white p-4">
        <h2>Welcome to Admin Dashboard</h2>
        <p>Select an option from the sidebar to manage content.</p>
      </div>
    </div>
  );
}

export default Dashboard;
