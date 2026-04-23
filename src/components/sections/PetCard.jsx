import React from 'react';

const PetCard = ({ pet }) => {
  return (
    <div className="p-4 border rounded-xl bg-white shadow-sm">
      <h3 className="font-bold">{pet?.name || 'Pet Name'}</h3>
      <p className="text-gray-500">{pet?.breed || 'Breed'}</p>
    </div>
  );
};

export default PetCard;