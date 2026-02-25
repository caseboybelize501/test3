import React from 'react';
import LoginForm from '../components/LoginForm';

const Login: React.FC = () => {
  const handleLogin = () => {
    // Login logic handled in LoginForm component
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <LoginForm onLogin={handleLogin} />
    </div>
  );
};

export default Login;