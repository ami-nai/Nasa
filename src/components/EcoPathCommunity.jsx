import React, { useState } from 'react';
import Sidebar from './Sidebar';
import MainFeed from './MainFeed';
import RightSidebar from './RightSidebar';
import './EcoPathCommunity.css';

const EcoPathCommunity = () => {
  const [activeTab, setActiveTab] = useState('Hot');

  return (
    <div className="ecopath-container">
      <Sidebar />
      <MainFeed activeTab={activeTab} setActiveTab={setActiveTab} />
      <RightSidebar />
    </div>
  );
};

export default EcoPathCommunity;
