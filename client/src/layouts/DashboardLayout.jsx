import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';

export default function DashboardLayout() {
  return (
    <div className="dash">
      <Sidebar />
      <section className="dash-content">
        <Outlet />
      </section>
    </div>
  );
}
