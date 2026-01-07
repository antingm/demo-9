import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { AUTHORIZED_ADMINS, COMPANY_INFO } from '../constants';
import {
    LayoutDashboard,
    FileText,
    Image as ImageIcon,
    Settings,
    LogOut,
    Menu,
    X,
    ChevronRight,
    Users
} from 'lucide-react';

const AdminLayout = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                navigate('/admin/login');
            } else if (!AUTHORIZED_ADMINS.includes(currentUser.email)) {
                await signOut(auth);
                navigate('/admin/login', { state: { error: '無權限存取此系統' } });
            } else {
                setUser(currentUser);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/admin/login');
        } catch (err) {
            console.error('登出失敗', err);
        }
    };

    const menuItems = [
        { id: 'dashboard', title: '控制台', icon: LayoutDashboard, path: '/admin' },
        { id: 'services', title: '服務管理', icon: FileText, path: '/admin/services' },
        { id: 'team', title: '團隊管理', icon: Users, path: '/admin/team' },
        { id: 'carousel', title: '輪播圖管理', icon: ImageIcon, path: '/admin/carousel' },
        { id: 'settings', title: '網站設定', icon: Settings, path: '/admin/settings' },
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-primary">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-copper border-t-transparent"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-charcoal flex">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:flex flex-col w-64 bg-primary border-r border-copper/10">
                <div className="p-6 border-b border-copper/10">
                    <h1 className="text-xl font-medium text-copper tracking-wider">AK Man Spa</h1>
                    <p className="text-muted text-xs mt-1">管理後台</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.id}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded transition-all ${location.pathname === item.path
                                ? 'bg-copper text-primary'
                                : 'text-muted hover:text-copper hover:bg-copper/10'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.title}</span>
                            {location.pathname === item.path && (
                                <ChevronRight size={16} className="ml-auto" />
                            )}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t border-copper/10">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 rounded transition-all font-medium"
                    >
                        <LogOut size={20} />
                        登出系統
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-primary border-b border-copper/10 flex items-center justify-between px-4 z-50">
                <h1 className="text-lg font-medium text-copper">AK CMS</h1>
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 text-copper"
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 bg-primary/80 z-40" onClick={() => setIsMobileMenuOpen(false)} />
            )}

            {/* Mobile Sidebar */}
            <aside className={`lg:hidden fixed top-0 left-0 bottom-0 w-64 bg-primary z-50 transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                <div className="p-6 border-b border-copper/10 flex items-center justify-between">
                    <h1 className="text-xl font-medium text-copper">AK CMS</h1>
                    <button onClick={() => setIsMobileMenuOpen(false)} className="text-copper"><X size={20} /></button>
                </div>
                <nav className="p-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.id}
                            to={item.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded transition-all ${location.pathname === item.path
                                ? 'bg-copper text-primary'
                                : 'text-muted hover:text-copper'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.title}</span>
                        </Link>
                    ))}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 rounded transition-all font-medium mt-4"
                    >
                        <LogOut size={20} />
                        登出系統
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 lg:p-8 pt-20 lg:pt-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
