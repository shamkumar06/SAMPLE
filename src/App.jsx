import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CoursePlayer from './pages/CoursePlayer';
import Courses from './pages/Courses';
import Jobs from './pages/Jobs';
import CareerRoadmap from './pages/CareerRoadmap'; // Keeping old one as backup or removing? Let's keep for now if linked
import CareerHub from './pages/CareerHub';
import RoadmapDetail from './pages/RoadmapDetail';

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/player/:courseId" element={<CoursePlayer />} />
          <Route path="/career-roadmap" element={<CareerHub />} />
          <Route path="/career-roadmap/:branchId/:specId" element={<RoadmapDetail />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
