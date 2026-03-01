import React from 'react';
import { useNavigate } from 'react-router-dom';
import GuitarForm from './GuitarForm';

const NewGuitar: React.FC = () => {
  const navigate = useNavigate();

  const handleClose = () => {
    // navigate back to the guitars list when the form is closed
    navigate('/guitars');
  };

  return <GuitarForm onClose={handleClose} />;
};

export default NewGuitar;
