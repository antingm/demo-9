import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Save, Loader } from 'lucide-react';

function Settings() {
    const [settings, setSettings] = useState({
        siteName: 'AK Man Spa',
        siteTagline: '專業 · 放鬆 · 舒壓',
        phone: '02-2381-0000',
        lineId: '@akmanspa',
        address: '台北市萬華區中華路一段180號',
        serviceHours: '每日 12:00 - 24:00',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const docRef = doc(db, 'settings', 'site');
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setSettings(prev => ({ ...prev, ...docSnap.data() }));
                }
            } catch (err) {
                console.error('Error fetching settings:', err);
            }
            setLoading(false);
        };
        fetchSettings();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            await setDoc(doc(db, 'settings', 'site'), settings);
            setMessage('設定已儲存');
        } catch (err) {
            setMessage('儲存失敗，請重試');
            console.error(err);
        }
        setSaving(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader className="w-8 h-8 text-copper animate-spin" />
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-light text-copper tracking-wider">網站設定</h1>
                    <p className="text-muted mt-1">管理網站基本資訊</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-3 bg-copper text-primary rounded font-medium hover:bg-copper-light transition-all disabled:opacity-50"
                >
                    {saving ? <Loader className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    儲存設定
                </button>
            </div>

            {message && (
                <div className={`mb-6 p-4 rounded ${message.includes('失敗') ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                    {message}
                </div>
            )}

            <div className="space-y-6">
                {/* Basic Info */}
                <div className="p-6 rounded border border-copper/20 bg-primary">
                    <h2 className="text-lg font-medium text-copper mb-4">基本資訊</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-muted text-sm mb-2">網站名稱</label>
                            <input
                                type="text"
                                value={settings.siteName}
                                onChange={(e) => setSettings(prev => ({ ...prev, siteName: e.target.value }))}
                                className="w-full px-4 py-3 rounded border border-copper/20 bg-charcoal text-light focus:border-copper outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-muted text-sm mb-2">標語</label>
                            <input
                                type="text"
                                value={settings.siteTagline}
                                onChange={(e) => setSettings(prev => ({ ...prev, siteTagline: e.target.value }))}
                                className="w-full px-4 py-3 rounded border border-copper/20 bg-charcoal text-light focus:border-copper outline-none transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="p-6 rounded border border-copper/20 bg-primary">
                    <h2 className="text-lg font-medium text-copper mb-4">聯絡資訊</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-muted text-sm mb-2">電話</label>
                            <input
                                type="text"
                                value={settings.phone}
                                onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                                className="w-full px-4 py-3 rounded border border-copper/20 bg-charcoal text-light focus:border-copper outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-muted text-sm mb-2">LINE ID</label>
                            <input
                                type="text"
                                value={settings.lineId}
                                onChange={(e) => setSettings(prev => ({ ...prev, lineId: e.target.value }))}
                                className="w-full px-4 py-3 rounded border border-copper/20 bg-charcoal text-light focus:border-copper outline-none transition-all"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-muted text-sm mb-2">地址</label>
                            <input
                                type="text"
                                value={settings.address}
                                onChange={(e) => setSettings(prev => ({ ...prev, address: e.target.value }))}
                                className="w-full px-4 py-3 rounded border border-copper/20 bg-charcoal text-light focus:border-copper outline-none transition-all"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-muted text-sm mb-2">營業時間</label>
                            <input
                                type="text"
                                value={settings.serviceHours}
                                onChange={(e) => setSettings(prev => ({ ...prev, serviceHours: e.target.value }))}
                                className="w-full px-4 py-3 rounded border border-copper/20 bg-charcoal text-light focus:border-copper outline-none transition-all"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings;
