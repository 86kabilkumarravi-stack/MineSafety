import React from 'react';

const DashboardCard = ({ title, value, icon: Icon, colorClass }) => {
  return (
    <article className={`stat card-glass`}>
      <div className={`stat-icon ${colorClass || 'equip-color'}`}>
        {Icon && <Icon size={24} />}
      </div>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
};

export default DashboardCard;
