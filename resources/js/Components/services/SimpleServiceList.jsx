import React from 'react';
import SimpleServiceItem from './SimpleServiceItem';

function SimpleServiceList({ services }) {
  return (
    <div className="service__block">
      {services.map((service, index) => (
        <SimpleServiceItem
          key={index}
          image={service.image}
          text={service.text}
          category={service.category}
        />
      ))}
    </div>
  );
}

export default SimpleServiceList; 