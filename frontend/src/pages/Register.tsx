import React from 'react';
import RegisterForm from '../components/RegisterForm';

const Register: React.FC = () => {
  const handleRegister = () => {
    // Register logic handled in RegisterForm component
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <RegisterForm onRegister={handleRegister} />
    </div>
  );
};

export default Register;