import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { BarChart3, Users, FileText, Calendar } from 'lucide-react';

function Dashboard() {
    const [stats, setStats] = useState({
        services: 0,
        team: 0,
        bookings: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Get services count
                const servicesSnap = await getDocs(collection(db, 'services'));
                // Get team count
                const teamSnap = await getDocs(collection(db, 'team'));

                setStats({
                    services: servicesSnap.size,
                    team: teamSnap.size,
                    bookings: 0, // Placeholder
                });
            } catch (err) {
                console.error('Error fetching stats:', err);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { title: '服務項目', value: stats.services || 3, icon: FileText, color: 'copper' },
        { title: '團隊成員', value: stats.team || 3, icon: Users, color: 'copper' },
        { title: '本月預約', value: stats.bookings || '—', icon: Calendar, color: 'copper' },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-light text-copper tracking-wider">控制台</h1>
                <p className="text-muted mt-1">歡迎回到 AK Man Spa 管理後台</p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {statCards.map((stat, index) => (
                    <div key={index} className="p-6 rounded border border-copper/20 bg-primary">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded border border-copper/30 flex items-center justify-center">
                                <stat.icon className="w-5 h-5 text-copper" />
                            </div>
                        </div>
                        <div className="text-3xl font-light text-light mb-1">{stat.value}</div>
                        <div className="text-muted text-sm">{stat.title}</div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="p-6 rounded border border-copper/20 bg-primary">
                <h2 className="text-lg font-medium text-copper mb-4">快速操作</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    <a href="/admin/services" className="p-4 rounded border border-copper/20 hover:border-copper/50 transition-all text-muted hover:text-copper">
                        管理服務項目
                    </a>
                    <a href="/admin/team" className="p-4 rounded border border-copper/20 hover:border-copper/50 transition-all text-muted hover:text-copper">
                        管理團隊成員
                    </a>
                    <a href="/admin/carousel" className="p-4 rounded border border-copper/20 hover:border-copper/50 transition-all text-muted hover:text-copper">
                        管理輪播圖片
                    </a>
                    <a href="/admin/settings" className="p-4 rounded border border-copper/20 hover:border-copper/50 transition-all text-muted hover:text-copper">
                        網站設定
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
