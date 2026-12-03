import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './screens/Home';
import Shop from './screens/Shop';
import Clinics from './screens/Clinics';
import Treatments from './screens/Treatments';
import Blog from './screens/Blog';
import About from './screens/About';
import Footer from './components/Footer';
import NotFound from './screens/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/clinics" element={<Clinics />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;