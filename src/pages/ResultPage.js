import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ResultPage.css';

function ResultPage() {
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [weddingInfo, setWeddingInfo] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [generatedContent, setGeneratedContent] = useState({
    audioUrl: null,
    videoUrl: null,
    qrCode: null
  });

  useEffect(() => {
    // 저장된 결혼식 정보 불러오기
    const savedInfo = localStorage.getItem('weddingInfo');
    if (savedInfo) {
      setWeddingInfo(JSON.parse(savedInfo));
    }

    // AI 생성 시뮬레이션
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setProcessing(false);
          // 실제로는 서버에서 생성된 파일 URL을 받아옴
          setGeneratedContent({
            audioUrl: '/sample-audio.mp3',
            videoUrl: '/sample-video.mp4',
            qrCode: '/sample-qr.png'
          });
          return 100;
        }
        return prev + 5;
      });
    }, 200);

    return () => clearInterval(progressInterval);
  }, []);

  const handleDownload = (type) => {
    alert(`${type} 다운로드가 시작됩니다.`);
    // 실제 다운로드 로직 구현
  };

  const handleShare = () => {
    alert('공유 링크가 생성되었습니다!');
    // 공유 로직 구현
  };

  if (processing) {
    return (
      <div className="result-page">
        <div className="processing-container">
          <div className="processing-animation">
            <div className="ai-icon">🤖</div>
            <h1 className="processing-title">AI가 맞춤형 콘텐츠를 생성하고 있습니다</h1>
            <p className="processing-description">
              {weddingInfo?.brideName}님과 {weddingInfo?.groomName}님의 특별한 순간을 준비하고 있어요
            </p>
          </div>

          <div className="progress-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="progress-text">{progress}%</p>
          </div>

          <div className="processing-steps">
            <div className={`step ${progress > 20 ? 'active' : ''}`}>
              <span className="step-icon">🎤</span>
              <span>음성 분석 중...</span>
            </div>
            <div className={`step ${progress > 40 ? 'active' : ''}`}>
              <span className="step-icon">🎵</span>
              <span>AI 학습 중...</span>
            </div>
            <div className={`step ${progress > 60 ? 'active' : ''}`}>
              <span className="step-icon">✨</span>
              <span>콘텐츠 생성 중...</span>
            </div>
            <div className={`step ${progress > 80 ? 'active' : ''}`}>
              <span className="step-icon">🎁</span>
              <span>마무리 중...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="result-page">
      <div className="result-container">
        <div className="success-header">
          <div className="success-icon">✅</div>
          <h1 className="result-title">생성 완료!</h1>
          <p className="result-subtitle">
            {weddingInfo?.brideName}님과 {weddingInfo?.groomName}님의 맞춤형 웨딩 보이스가 준비되었습니다
          </p>
        </div>

        {/* 서비스별 결과 표시 */}
        <div className="result-content">
          {weddingInfo?.serviceType === 'custom-song' && (
            <div className="result-card">
              <h2 className="card-title">🎵 AI 커스텀 축가</h2>
              <div className="preview-section">
                <div className="audio-preview">
                  <div className="waveform-animation">
                    <div className="wave"></div>
                    <div className="wave"></div>
                    <div className="wave"></div>
                    <div className="wave"></div>
                    <div className="wave"></div>
                  </div>
                  <p className="preview-text">미리 듣기</p>
                  {/* 실제 오디오 플레이어 */}
                  {/* <audio controls src={generatedContent.audioUrl} className="audio-player" /> */}
                </div>
                <div className="info-box">
                  <p><strong>곡 정보</strong></p>
                  <p>제목: {weddingInfo?.brideName} ♥ {weddingInfo?.groomName}의 축가</p>
                  <p>분위기: {weddingInfo?.songPreference === 'romantic' ? '로맨틱' :
                             weddingInfo?.songPreference === 'cheerful' ? '경쾌한' :
                             weddingInfo?.songPreference === 'emotional' ? '감성적' : '모던'}</p>
                  <p>길이: 약 3분</p>
                </div>
              </div>
              <button className="download-button" onClick={() => handleDownload('축가 음원')}>
                📥 다운로드
              </button>
            </div>
          )}

          {weddingInfo?.serviceType === 'story-video' && (
            <div className="result-card">
              <h2 className="card-title">🎬 스토리텔링 AI 식전 영상</h2>
              <div className="preview-section">
                <div className="video-preview">
                  <div className="video-placeholder">
                    <span className="play-icon">▶</span>
                    <p>영상 미리보기</p>
                  </div>
                  {/* 실제 비디오 플레이어 */}
                  {/* <video controls src={generatedContent.videoUrl} className="video-player" /> */}
                </div>
                <div className="info-box">
                  <p><strong>영상 정보</strong></p>
                  <p>해상도: Full HD (1920x1080)</p>
                  <p>길이: 약 5분</p>
                  <p>배경음악: AI 오리지널 작곡</p>
                </div>
              </div>
              <button className="download-button" onClick={() => handleDownload('식전 영상')}>
                📥 다운로드
              </button>
            </div>
          )}

          {weddingInfo?.serviceType === 'voice-guestbook' && (
            <div className="result-card">
              <h2 className="card-title">📱 보이스 방명록 QR</h2>
              <div className="preview-section">
                <div className="qr-preview">
                  <div className="qr-code">
                    <div className="qr-placeholder">QR CODE</div>
                    {/* 실제 QR 코드 이미지 */}
                    {/* <img src={generatedContent.qrCode} alt="QR Code" /> */}
                  </div>
                  <p className="qr-instruction">
                    이 QR 코드를 청첩장에 삽입하세요
                  </p>
                </div>
                <div className="info-box">
                  <p><strong>방명록 정보</strong></p>
                  <p>링크 주소: wedding-voice.com/guest/{weddingInfo?.brideName}-{weddingInfo?.groomName}</p>
                  <p>하객들이 QR 코드를 스캔하면:</p>
                  <ul>
                    <li>AI 생성 초대 메시지 청취</li>
                    <li>축하 메시지 음성 녹음</li>
                    <li>실시간 방명록 확인</li>
                  </ul>
                </div>
              </div>
              <div className="button-group">
                <button className="download-button" onClick={() => handleDownload('QR 코드')}>
                  📥 QR 코드 다운로드
                </button>
                <button className="share-button" onClick={handleShare}>
                  🔗 링크 복사
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 추가 옵션 */}
        <div className="additional-options">
          <h3 className="options-title">추가 서비스</h3>
          <div className="options-grid">
            <div className="option-card">
              <span className="option-icon">📧</span>
              <p>이메일로 전송</p>
            </div>
            <div className="option-card">
              <span className="option-icon">☁️</span>
              <p>클라우드 저장</p>
            </div>
            <div className="option-card">
              <span className="option-icon">🎁</span>
              <p>다른 서비스 추가</p>
            </div>
          </div>
        </div>

        <div className="navigation-buttons">
          <button className="home-button" onClick={() => navigate('/')}>
            🏠 홈으로
          </button>
          <button className="new-button" onClick={() => {
            localStorage.removeItem('weddingInfo');
            navigate('/voice-upload');
          }}>
            ➕ 새로 만들기
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
