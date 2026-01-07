import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyMobileFooter from './components/StickyMobileFooter';

// Admin components
import AdminLayout from './admin/AdminLayout';
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';
import Settings from './admin/Settings';

const MainSite = () => (
  <>
    <Navbar />
    <main className="pt-16 sm:pt-20">
      <Hero />
      <About />
      <Services />
      <Pricing />
      <Team />
      <Contact />
    </main>
    <Footer />
    <StickyMobileFooter />
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Site */}
        <Route path="/" element={<MainSite />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
