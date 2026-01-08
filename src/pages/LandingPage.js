import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  const services = [
    {
      id: 'custom-song',
      title: 'AI 커스텀 축가',
      description: '신랑·신부의 목소리를 학습시켜 본인들의 음색으로 완벽한 축가를 생성합니다',
      icon: '🎵',
      features: [
        '가창에 자신 없어도 OK',
        '본인 목소리로 진심 전달',
        '디지털 세레나데'
      ]
    },
    {
      id: 'story-video',
      title: '스토리텔링 AI 식전 영상',
      description: '두 사람의 연애 서사를 바탕으로 AI 오리지널 배경음악이 삽입된 영화 같은 영상',
      icon: '🎬',
      features: [
        'AI 작사/작곡 배경음악',
        '영화 같은 분위기',
        '고퀄리티 영상 제작'
      ]
    },
    {
      id: 'voice-guestbook',
      title: '보이스 방명록(QR)',
      description: '청첩장 QR 코드로 AI 생성 초대 메시지를 전달하고 하객의 축하 메시지를 받습니다',
      icon: '📱',
      features: [
        'QR 코드 간편 접근',
        'AI 초대 메시지',
        '하객 축하 메시지 수집'
      ]
    }
  ];

  return (
    <div className="landing-page">
      <header className="hero-section">
        <h1 className="main-title">AI 맞춤형 웨딩 보이스</h1>
        <p className="subtitle">
          당신의 목소리로 특별한 순간을 더 특별하게
        </p>
        <button
          className="cta-button"
          onClick={() => navigate('/voice-upload')}
        >
          시작하기
        </button>
      </header>

      <section className="services-section">
        <h2 className="section-title">제공 서비스</h2>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <h2 className="section-title">이용 방법</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>음성 녹음/업로드</h3>
            <p>신랑·신부의 목소리를 녹음하거나 파일을 업로드합니다</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>결혼식 정보 입력</h3>
            <p>이름, 날짜, 장소 등 결혼식 정보를 입력합니다</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>AI 생성</h3>
            <p>AI가 맞춤형 웨딩 보이스를 생성합니다</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>결과 확인</h3>
            <p>생성된 결과를 듣고 다운로드합니다</p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <p>&copy; 2024 AI Wedding Voice Service. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
