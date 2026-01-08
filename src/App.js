import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import VoiceUploadPage from './pages/VoiceUploadPage';
import WeddingInfoPage from './pages/WeddingInfoPage';
import ResultPage from './pages/ResultPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/voice-upload" element={<VoiceUploadPage />} />
          <Route path="/wedding-info" element={<WeddingInfoPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
