import { Navigate } from 'react-router-dom';
import { getStoredUser } from '@/lib/api';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
