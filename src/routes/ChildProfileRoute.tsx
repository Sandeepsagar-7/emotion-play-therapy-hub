
import React, { useEffect } from 'react';
import ChildProfile from '@/components/child/ChildProfile';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ChildProfileRoute = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isAuthenticated || (user && user.role !== 'child')) {
      navigate('/login');
    }
  }, [isAuthenticated, user, navigate]);

  return <ChildProfile />;
};

export default ChildProfileRoute;
