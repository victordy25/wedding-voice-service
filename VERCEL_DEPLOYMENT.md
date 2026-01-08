# Vercel 배포 가이드

CLI에서 SSL 오류가 발생하는 경우, 웹 대시보드를 통해 배포할 수 있습니다.

## 방법 1: Vercel 웹 대시보드로 배포 (가장 쉬움)

### 단계 1: GitHub에 프로젝트 업로드

1. GitHub에 로그인하고 새 repository 생성
   - Repository 이름: `wedding-voice-service`
   - Public으로 설정

2. 터미널에서 다음 명령어 실행:

```bash
cd wedding-voice-service

# Git 초기화
git init
git add .
git commit -m "Initial commit: AI Wedding Voice Service"

# GitHub repository 연결 (YOUR_USERNAME을 본인 GitHub 아이디로 변경)
git remote add origin https://github.com/YOUR_USERNAME/wedding-voice-service.git
git branch -M main
git push -u origin main
```

### 단계 2: Vercel에서 배포

1. [vercel.com](https://vercel.com)에 접속
2. "Sign Up" 클릭 후 GitHub 계정으로 가입
3. 대시보드에서 "Add New Project" 클릭
4. GitHub repository 목록에서 `wedding-voice-service` 선택
5. "Import" 클릭
6. 설정 확인:
   - Framework Preset: `Create React App` (자동 감지됨)
   - Build Command: `npm run build`
   - Output Directory: `build`
7. "Deploy" 클릭

**완료!** 2-3분 후 배포가 완료되고 URL이 생성됩니다.

예: `https://wedding-voice-service.vercel.app`

---

## 방법 2: Vercel CLI로 배포 (SSL 오류 우회)

SSL 인증서 오류가 발생하는 경우:

```bash
# NODE_TLS_REJECT_UNAUTHORIZED 환경변수 설정
set NODE_TLS_REJECT_UNAUTHORIZED=0

# Vercel 배포
cd wedding-voice-service
vercel --yes
```

⚠️ 주의: 이 방법은 보안상 권장되지 않으므로, 가능하면 웹 대시보드 사용을 권장합니다.

---

## 방법 3: GitHub 없이 직접 배포

GitHub를 사용하지 않고 Vercel에 직접 배포하려면:

1. [vercel.com](https://vercel.com)에서 로그인
2. 대시보드에서 "Add New Project" 클릭
3. "Import Third-Party Git Repository" 클릭하지 않고
4. 아래로 스크롤하여 "Import from Git" 대신
5. 로컬 파일을 직접 업로드하는 옵션 찾기

또는 Vercel Desktop App 사용:
1. [Vercel Desktop](https://vercel.com/desktop) 다운로드
2. 앱 설치 후 로그인
3. 프로젝트 폴더 드래그 앤 드롭

---

## 배포 후 확인사항

배포가 완료되면:

1. ✅ **Production URL 확인**
   - 예: `https://wedding-voice-service-xyz123.vercel.app`

2. ✅ **모든 페이지 테스트**
   - 메인 페이지: `/`
   - 음성 업로드: `/voice-upload`
   - 결혼식 정보: `/wedding-info`
   - 결과 페이지: `/result`

3. ✅ **모바일 반응형 확인**
   - 모바일에서도 잘 보이는지 확인

---

## 자동 재배포 설정

GitHub와 연동한 경우:

```bash
# 코드 수정 후
git add .
git commit -m "Update: 변경사항 설명"
git push
```

Push하면 Vercel이 자동으로 재배포합니다! (약 2-3분 소요)

---

## 커스텀 도메인 설정 (선택사항)

1. Vercel 프로젝트 대시보드에서 "Settings" 클릭
2. "Domains" 탭 선택
3. 원하는 도메인 입력
   - 무료 도메인: `your-name.vercel.app`
   - 커스텀 도메인: 본인이 소유한 도메인 연결 가능

---

## 문제 해결

### 배포는 되었는데 페이지가 404 오류
- `vercel.json` 파일이 있는지 확인
- 이미 프로젝트에 포함되어 있습니다!

### 빌드 실패
- Vercel 대시보드의 "Deployments" 탭에서 로그 확인
- 로컬에서 `npm run build`가 성공하는지 먼저 확인

### 환경 변수 설정
- Vercel 대시보드 > Settings > Environment Variables
- API 키 등 민감한 정보 설정 가능

---

## 무료 플랜 제한

- ✅ 무제한 배포
- ✅ 100GB 대역폭/월
- ✅ HTTPS 자동 적용
- ✅ 자동 CDN
- ✅ Serverless Functions

개인 프로젝트로 충분히 사용 가능합니다!

---

## 추천 배포 순서

1. **첫 배포**: GitHub + Vercel 연동 (자동화)
2. **업데이트**: Git push만 하면 자동 재배포
3. **도메인**: 원하는 경우 커스텀 도메인 설정

가장 쉬운 방법은 GitHub에 올리고 Vercel과 연동하는 것입니다!
