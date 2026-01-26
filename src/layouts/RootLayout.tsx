import { Outlet } from 'react-router-dom';
import CustomCursor from '../components/ui/CustomCursor';

const RootLayout = () => {
  return (
    <>
      <CustomCursor />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default RootLayout;
