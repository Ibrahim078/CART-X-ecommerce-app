import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../pages/Navbar';

const MainLayout = () => {
    const loaction = useLocation();
    const hideNavbarPaths = ['/login', '/register'];
    const hideNavbar = hideNavbarPaths.includes(loaction.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Outlet/>
    </>
  )
}

export default MainLayout
