import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthGuard } from './guards';
import { AuthLayout } from '../components/layout/AuthLayout';
import { PrivateLayout } from '../components/layout/PrivateLayout';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { GuaranteeDetailPage } from '../features/guarantee/pages/GuaranteeDetailPage';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route
        element={
          <AuthGuard>
            <PrivateLayout />
          </AuthGuard>
        }
      >
        <Route path="/garantias/:id" element={<GuaranteeDetailPage />} />
        <Route path="/" element={<Navigate to="/garantias/GAR-001" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
