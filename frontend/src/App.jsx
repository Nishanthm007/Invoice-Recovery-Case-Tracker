import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CaseList from './pages/CaseList';
import CaseDetail from './pages/CaseDetail';
import CaseCreate from './pages/CaseCreate';
import ClientCreate from './pages/ClientCreate';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cases" element={<CaseList />} />
          <Route path="/cases/new" element={<CaseCreate />} />
          <Route path="/cases/:id" element={<CaseDetail />} />
          <Route path="/clients/new" element={<ClientCreate />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
