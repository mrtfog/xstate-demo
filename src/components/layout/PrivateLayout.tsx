import { Outlet, Link } from 'react-router-dom';
import { useAppSelector } from '../../core/hooks/useAppDispatch';

export function PrivateLayout() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="private-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Finaer</h2>
          <span>Argentina</span>
        </div>
        <nav className="sidebar-nav">
          <Link to="/garantias/GAR-001" className="nav-link active">
            Garantías
          </Link>
        </nav>
        <div className="sidebar-footer">
          <span className="user-name">{user?.name}</span>
          <span className="user-role">{user?.role}</span>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
