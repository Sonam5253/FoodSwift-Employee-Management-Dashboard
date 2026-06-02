import { useState } from 'react';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import DashboardPage from './pages/Dashboard/DashboardPage.jsx';
import EmployeesPage from './pages/Employees/EmployeesPage.jsx';
import SuspendedEmployeesPage from './pages/Employees/SuspendedEmployeesPage.jsx';
import EmployeeLogsPage from './pages/EmployeeLogs/EmployeeLogsPage.jsx';
import RestaurantsPage from './pages/Restaurants/RestaurantsPage.jsx';
import DeliveriesPage from './pages/Deliveries/DeliveriesPage.jsx';
import GrublockPage from './pages/Grublock/GrublockPage.jsx';
import SystemLogsPage from './pages/SystemLogs/SystemLogsPage.jsx';
import HelpPage from './pages/Help/HelpPage.jsx';
import { EmployeeProvider } from './context/EmployeeContext.jsx';

const routes = {
  dashboard: DashboardPage,
  restaurants: RestaurantsPage,
  deliveries: DeliveriesPage,
  grublock: GrublockPage,
  employees: EmployeesPage,
  suspended: SuspendedEmployeesPage,
  'employee-logs': EmployeeLogsPage,
  logs: SystemLogsPage,
  help: HelpPage,
};

export default function App() {
  const [route, setRoute] = useState('dashboard');
  const [routeParams, setRouteParams] = useState({});
  const Page = routes[route] || DashboardPage;

  const navigate = (nextRoute, params = {}) => {
    setRoute(nextRoute);
    setRouteParams(params);
  };

  return (
    <EmployeeProvider>
      <DashboardLayout currentRoute={route} onNavigate={navigate}>
        <Page onNavigate={navigate} routeParams={routeParams} />
      </DashboardLayout>
    </EmployeeProvider>
  );
}
