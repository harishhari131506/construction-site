import { Navbar } from '../ui/Navbar';
import { Outlet } from 'react-router-dom';

import CustomCursor from '../ui/CustomCursor';

export const Layout = () => {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#F5F1EC] scroll-smooth antialiased selection:bg-[#F5F1EC] selection:text-[#0a0a0a]">
            {/* Global Custom Cursor */}
            <CustomCursor />

            <Navbar />

            <main className="relative z-10">
                <Outlet />
            </main>

            {/* Footer will go here */}
        </div>
    );
};
