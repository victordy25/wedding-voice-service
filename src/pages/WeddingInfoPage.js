import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './WeddingInfoPage.css';

function WeddingInfoPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    brideName: '',
    groomName: '',
    weddingDate: '',
    weddingTime: '',
    venue: '',
    venueAddress: '',
    story: '',
    songPreference: 'romantic',
    serviceType: 'custom-song'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.brideName || !formData.groomName || !formData.weddingDate) {
      alert('필수 정보를 모두 입력해주세요.');
      return;
    }

    // 폼 데이터를 로컬 스토리지나 상태 관리에 저장
    localStorage.setItem('weddingInfo', JSON.stringify(formData));

    // 결과 페이지로 이동
    navigate('/result');
  };

  return (
    <div className="wedding-info-page">
      <div className="info-container">
        <h1 className="page-title">결혼식 정보 입력</h1>
        <p className="page-description">
          맞춤형 웨딩 보이스를 생성하기 위한 정보를 입력해주세요
        </p>

        <form onSubmit={handleSubmit} className="wedding-form">
          {/* 서비스 타입 선택 */}
          <div className="form-section">
            <h2 className="section-title">서비스 선택</h2>
            <div className="service-options">
              <label className="service-option">
                <input
                  type="radio"
                  name="serviceType"
                  value="custom-song"
                  checked={formData.serviceType === 'custom-song'}
                  onChange={handleChange}
                />
                <div className="option-content">
                  <span className="option-icon">🎵</span>
                  <span className="option-label">AI 커스텀 축가</span>
                </div>
              </label>
              <label className="service-option">
                <input
                  type="radio"
                  name="serviceType"
                  value="story-video"
                  checked={formData.serviceType === 'story-video'}
                  onChange={handleChange}
                />
                <div className="option-content">
                  <span className="option-icon">🎬</span>
                  <span className="option-label">스토리텔링 AI 식전 영상</span>
                </div>
              </label>
              <label className="service-option">
                <input
                  type="radio"
                  name="serviceType"
                  value="voice-guestbook"
                  checked={formData.serviceType === 'voice-guestbook'}
                  onChange={handleChange}
                />
                <div className="option-content">
                  <span className="option-icon">📱</span>
                  <span className="option-label">보이스 방명록</span>
                </div>
              </label>
            </div>
          </div>

          {/* 기본 정보 */}
          <div className="form-section">
            <h2 className="section-title">기본 정보</h2>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">신부 이름 *</label>
                <input
                  type="text"
                  name="brideName"
                  value={formData.brideName}
                  onChange={handleChange}
                  placeholder="예: 김지은"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">신랑 이름 *</label>
                <input
                  type="text"
                  name="groomName"
                  value={formData.groomName}
                  onChange={handleChange}
                  placeholder="예: 이민수"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">결혼식 날짜 *</label>
                <input
                  type="date"
                  name="weddingDate"
                  value={formData.weddingDate}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">결혼식 시간</label>
                <input
                  type="time"
                  name="weddingTime"
                  value={formData.weddingTime}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* 장소 정보 */}
          <div className="form-section">
            <h2 className="section-title">장소 정보</h2>
            <div className="form-group">
              <label className="form-label">예식장 이름</label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="예: 더 클래식 컨벤션"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">예식장 주소</label>
              <input
                type="text"
                name="venueAddress"
                value={formData.venueAddress}
                onChange={handleChange}
                placeholder="예: 서울특별시 강남구 테헤란로 123"
                className="form-input"
              />
            </div>
          </div>

          {/* 스토리 */}
          <div className="form-section">
            <h2 className="section-title">우리들의 이야기</h2>
            <div className="form-group">
              <label className="form-label">연애 스토리 (선택사항)</label>
              <textarea
                name="story"
                value={formData.story}
                onChange={handleChange}
                placeholder="두 사람의 만남과 사랑 이야기를 자유롭게 작성해주세요. AI가 이를 바탕으로 더욱 감동적인 콘텐츠를 만들어드립니다."
                className="form-textarea"
                rows="6"
              />
            </div>
          </div>

          {/* 곡 스타일 선택 */}
          {formData.serviceType === 'custom-song' && (
            <div className="form-section">
              <h2 className="section-title">곡 분위기</h2>
              <div className="style-options">
                <label className="style-option">
                  <input
                    type="radio"
                    name="songPreference"
                    value="romantic"
                    checked={formData.songPreference === 'romantic'}
                    onChange={handleChange}
                  />
                  <span>로맨틱</span>
                </label>
                <label className="style-option">
                  <input
                    type="radio"
                    name="songPreference"
                    value="cheerful"
                    checked={formData.songPreference === 'cheerful'}
                    onChange={handleChange}
                  />
                  <span>경쾌한</span>
                </label>
                <label className="style-option">
                  <input
                    type="radio"
                    name="songPreference"
                    value="emotional"
                    checked={formData.songPreference === 'emotional'}
                    onChange={handleChange}
                  />
                  <span>감성적</span>
                </label>
                <label className="style-option">
                  <input
                    type="radio"
                    name="songPreference"
                    value="modern"
                    checked={formData.songPreference === 'modern'}
                    onChange={handleChange}
                  />
                  <span>모던</span>
                </label>
              </div>
            </div>
          )}

          <div className="navigation-buttons">
            <button
              type="button"
              className="back-button"
              onClick={() => navigate('/voice-upload')}
            >
              ← 이전
            </button>
            <button type="submit" className="submit-button">
              AI 생성 시작 →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default WeddingInfoPage;
