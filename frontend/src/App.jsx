import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Circuits from './pages/Circuits';
import CircuitDetail from './pages/CircuitDetail';
import Guide from './pages/Guide';
import Contact from './pages/Contact';
import Excursions from './pages/Excursions';
import Hebergements from './pages/Hebergements';
import Culture from './pages/Culture';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="destinations/:slug" element={<DestinationDetail />} />
        <Route path="circuits" element={<Circuits />} />
        <Route path="circuits/:slug" element={<CircuitDetail />} />
        <Route path="excursions" element={<Excursions />} />
        <Route path="hebergements" element={<Hebergements />} />
        <Route path="culture" element={<Culture />} />
        <Route path="guide" element={<Guide />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
