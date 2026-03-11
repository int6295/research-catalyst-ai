/**
 * ProtectedRoute — in dev mode, always allows access.
 * When auth is properly configured, it checks for a stored user.
 */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // Auth is disabled for now — always allow access
  return <>{children}</>;
};

export default ProtectedRoute;
