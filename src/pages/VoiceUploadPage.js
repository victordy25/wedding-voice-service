import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './VoiceUploadPage.css';

function VoiceUploadPage() {
  const navigate = useNavigate();
  const [recordingBride, setRecordingBride] = useState(false);
  const [recordingGroom, setRecordingGroom] = useState(false);
  const [brideAudio, setBrideAudio] = useState(null);
  const [groomAudio, setGroomAudio] = useState(null);
  const brideFileInputRef = useRef(null);
  const groomFileInputRef = useRef(null);

  const handleFileUpload = (event, type) => {
    const file = event.target.files[0];
    if (file) {
      const audioUrl = URL.createObjectURL(file);
      if (type === 'bride') {
        setBrideAudio({ file, url: audioUrl });
      } else {
        setGroomAudio({ file, url: audioUrl });
      }
    }
  };

  const startRecording = (type) => {
    if (type === 'bride') {
      setRecordingBride(true);
    } else {
      setRecordingGroom(true);
    }
    // 실제 녹음 기능은 Web Audio API를 사용하여 구현
    console.log(`Recording started for ${type}`);
  };

  const stopRecording = (type) => {
    if (type === 'bride') {
      setRecordingBride(false);
      // 녹음 완료 후 데이터 처리
      setBrideAudio({ file: 'recorded', url: 'blob:...' });
    } else {
      setRecordingGroom(false);
      setGroomAudio({ file: 'recorded', url: 'blob:...' });
    }
    console.log(`Recording stopped for ${type}`);
  };

  const handleNext = () => {
    if (brideAudio && groomAudio) {
      navigate('/wedding-info');
    } else {
      alert('신랑과 신부의 음성을 모두 업로드해주세요.');
    }
  };

  return (
    <div className="voice-upload-page">
      <div className="upload-container">
        <h1 className="page-title">음성 녹음/업로드</h1>
        <p className="page-description">
          신랑·신부의 목소리를 녹음하거나 파일을 업로드해주세요
        </p>

        <div className="upload-sections">
          {/* 신부 섹션 */}
          <div className="upload-section">
            <h2 className="section-header">신부 음성</h2>
            <div className="upload-card">
              <div className="upload-icon">👰</div>

              <div className="button-group">
                <button
                  className={`record-button ${recordingBride ? 'recording' : ''}`}
                  onClick={() => recordingBride ? stopRecording('bride') : startRecording('bride')}
                >
                  {recordingBride ? '녹음 중지' : '🎤 녹음하기'}
                </button>

                <button
                  className="upload-button"
                  onClick={() => brideFileInputRef.current.click()}
                >
                  📁 파일 업로드
                </button>
                <input
                  ref={brideFileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={(e) => handleFileUpload(e, 'bride')}
                  style={{ display: 'none' }}
                />
              </div>

              {brideAudio && (
                <div className="audio-preview">
                  <p className="upload-success">✓ 음성이 업로드되었습니다</p>
                  {brideAudio.url && brideAudio.url !== 'blob:...' && (
                    <audio controls src={brideAudio.url} className="audio-player" />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 신랑 섹션 */}
          <div className="upload-section">
            <h2 className="section-header">신랑 음성</h2>
            <div className="upload-card">
              <div className="upload-icon">🤵</div>

              <div className="button-group">
                <button
                  className={`record-button ${recordingGroom ? 'recording' : ''}`}
                  onClick={() => recordingGroom ? stopRecording('groom') : startRecording('groom')}
                >
                  {recordingGroom ? '녹음 중지' : '🎤 녹음하기'}
                </button>

                <button
                  className="upload-button"
                  onClick={() => groomFileInputRef.current.click()}
                >
                  📁 파일 업로드
                </button>
                <input
                  ref={groomFileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={(e) => handleFileUpload(e, 'groom')}
                  style={{ display: 'none' }}
                />
              </div>

              {groomAudio && (
                <div className="audio-preview">
                  <p className="upload-success">✓ 음성이 업로드되었습니다</p>
                  {groomAudio.url && groomAudio.url !== 'blob:...' && (
                    <audio controls src={groomAudio.url} className="audio-player" />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="tips-section">
          <h3>💡 녹음 팁</h3>
          <ul>
            <li>조용한 환경에서 녹음해주세요</li>
            <li>마이크와 30cm 정도 거리를 유지하세요</li>
            <li>최소 30초 이상 녹음하는 것을 권장합니다</li>
            <li>지원 파일 형식: MP3, WAV, M4A</li>
          </ul>
        </div>

        <div className="navigation-buttons">
          <button className="back-button" onClick={() => navigate('/')}>
            ← 이전
          </button>
          <button
            className="next-button"
            onClick={handleNext}
            disabled={!brideAudio || !groomAudio}
          >
            다음 →
          </button>
        </div>
      </div>
    </div>
  );
}

export default VoiceUploadPage;
