# AI 웨딩 보이스 서비스 배포 가이드

이 프로젝트를 무료로 배포하여 다른 사람들과 공유하는 방법입니다.

## 방법 1: Vercel로 배포 (추천)

Vercel은 React 앱을 무료로 호스팅할 수 있는 가장 쉬운 방법입니다.

### 1단계: Vercel 계정 만들기
1. [vercel.com](https://vercel.com)에 접속
2. GitHub 계정으로 가입 (무료)

### 2단계: 프로젝트를 GitHub에 업로드

먼저 프로젝트를 GitHub에 올려야 합니다:

```bash
# wedding-voice-service 폴더에서 실행
git init
git add .
git commit -m "Initial commit"

# GitHub에서 새 repository 생성 후
git remote add origin https://github.com/YOUR_USERNAME/wedding-voice-service.git
git branch -M main
git push -u origin main
```

### 3단계: Vercel에서 배포

1. Vercel 대시보드에서 "Add New Project" 클릭
2. GitHub repository 연결
3. "wedding-voice-service" 선택
4. "Deploy" 클릭

**완료!** 몇 분 후 `https://your-project-name.vercel.app` 주소가 생성됩니다.

### Vercel CLI로 빠르게 배포

```bash
# Vercel CLI 설치
npm install -g vercel

# wedding-voice-service 폴더에서 실행
cd wedding-voice-service
vercel

# 첫 배포 시 몇 가지 질문에 답하면 됩니다
# 모든 질문에 Enter를 눌러 기본값을 사용하면 됩니다
```

---

## 방법 2: Netlify로 배포

Netlify도 무료이며 사용이 매우 간단합니다.

### GUI로 배포 (드래그 앤 드롭)

1. [netlify.com](https://www.netlify.com)에서 가입 (무료)
2. "Sites" 탭으로 이동
3. `wedding-voice-service/build` 폴더를 드래그 앤 드롭

**완료!** 즉시 URL이 생성됩니다.

### Netlify CLI로 배포

```bash
# Netlify CLI 설치
npm install -g netlify-cli

# wedding-voice-service 폴더에서 실행
cd wedding-voice-service
netlify deploy

# 프로덕션 배포
netlify deploy --prod
```

---

## 방법 3: GitHub Pages로 배포

완전 무료이지만 설정이 조금 더 필요합니다.

### 설정 방법

1. `package.json`에 homepage 추가:
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/wedding-voice-service",
  ...
}
```

2. GitHub Pages 패키지 설치:
```bash
npm install --save-dev gh-pages
```

3. `package.json`의 scripts에 추가:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build",
  ...
}
```

4. 배포:
```bash
npm run deploy
```

GitHub에서 Settings > Pages > Source를 "gh-pages" 브랜치로 설정하면 완료!

---

## 로컬 네트워크에서 테스트

같은 Wi-Fi에 있는 사람들과 공유하려면:

```bash
# wedding-voice-service 폴더에서
npm install -g serve
serve -s build -l 3000

# 또는
npm start
```

그 다음 컴퓨터의 IP 주소를 확인:
- Windows: `ipconfig` 실행 후 IPv4 주소 확인
- 다른 사람들은 `http://YOUR_IP:3000`으로 접속

---

## 배포 후 업데이트 방법

### Vercel/Netlify (GitHub 연동된 경우)
```bash
git add .
git commit -m "업데이트 내용"
git push
```
자동으로 재배포됩니다!

### Vercel CLI
```bash
vercel --prod
```

### Netlify CLI
```bash
netlify deploy --prod
```

---

## 추천 배포 방법 요약

| 방법 | 난이도 | 속도 | 추천 |
|------|--------|------|------|
| **Vercel** | ⭐ 쉬움 | 🚀 매우 빠름 | ✅ 최고 추천 |
| **Netlify (드래그앤드롭)** | ⭐ 쉬움 | 🚀 매우 빠름 | ✅ 추천 |
| GitHub Pages | ⭐⭐ 보통 | 🐌 보통 | 괜찮음 |

**가장 쉬운 방법**: Netlify 드래그 앤 드롭
- 빌드된 `build` 폴더를 그냥 드래그만 하면 끝!

**가장 전문적인 방법**: Vercel + GitHub
- GitHub에 올리고 Vercel과 연동하면 push할 때마다 자동 배포!

---

## 문제 해결

### 빌드 오류가 발생하는 경우
```bash
# 캐시 삭제 후 재빌드
rm -rf node_modules
npm install
npm run build
```

### 라우팅이 작동하지 않는 경우
- `vercel.json` 또는 `netlify.toml` 파일이 제대로 생성되었는지 확인
- 이미 프로젝트에 포함되어 있습니다!

### 무료 플랜 제한
- Vercel: 월 100GB 대역폭 (개인 프로젝트에 충분)
- Netlify: 월 100GB 대역폭, 300분 빌드 시간
- GitHub Pages: 월 100GB 대역폭

개인 프로젝트나 포트폴리오로는 충분합니다!
