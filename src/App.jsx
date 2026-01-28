import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Track from './pages/Track';
import Admin from './pages/Admin';
import Navbar from './components/ui/Navbar';
import Footer from './components/main_components/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/track" element={<Track />} />
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default App;
