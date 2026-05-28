import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { useAppDispatch } from '../../../core/hooks/useAppDispatch';
import { loginThunk } from '../../../stores/auth.slice';

export function LoginForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@finaer.com');
  const [password, setPassword] = useState('finaer2024');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await dispatch(loginThunk({ email, password })).unwrap();
      navigate('/garantias/GAR-001');
    } catch {
      // error handled by slice
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2 className="login-title">Iniciar Sesión</h2>
      <p className="login-subtitle">Finaer Argentina — Gestor de Garantías</p>

      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Contraseña"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <div className="login-hint">
        <small>
          Credenciales demo: <code>admin@finaer.com</code> / <code>finaer2024</code>
        </small>
      </div>

      <Button type="submit" isLoading={isSubmitting} size="lg" className="login-submit">
        Ingresar
      </Button>
    </form>
  );
}
