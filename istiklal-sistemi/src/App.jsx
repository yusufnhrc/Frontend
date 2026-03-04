import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateRequest from './pages/CreateRequest';
import QueryRequest from './pages/QueryRequest';
import AdminPanel from './pages/AdminPanel';
import DocumentModule from './pages/DocumentModule';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="container mx-auto py-8 px-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/giris" element={<Login />} />
              <Route path="/talep-olustur" element={<CreateRequest />} />
              <Route path="/talep-sorgula" element={<QueryRequest />} />
              <Route path="/panel" element={<Dashboard />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/dokumanlar" element={<DocumentModule />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;