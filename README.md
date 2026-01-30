# 🎨 AI 그림 맞추기 게임

Gemini AI가 사용자의 그림을 분석하고 맞추는 재미있는 게임입니다!

## 🎮 게임 방법

1. "게임 시작" 버튼을 클릭합니다
2. 화면에 표시되는 랜덤한 주제(예: 사과, 나무, 집 등)를 확인합니다
3. 캔버스에 마우스로 그림을 그립니다
4. "AI에게 보여주기" 버튼을 클릭합니다
5. AI가 그림을 분석하고 무엇을 그렸는지 맞춥니다!

## 🚀 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. Gemini API 키 설정
`.env` 파일을 열고 Gemini API 키를 입력하세요:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

Gemini API 키는 [Google AI Studio](https://makersuite.google.com/app/apikey)에서 무료로 발급받을 수 있습니다.

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

## 🛠️ 기술 스택

- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빌드 도구
- **Google Gemini AI** - 이미지 분석
- **Canvas API** - 그림 그리기

## 📁 프로젝트 구조

```
src/
├── components/
│   ├── DrawingCanvas.tsx    # 그림 그리기 캔버스 컴포넌트
│   └── DrawingCanvas.css
├── utils/
│   ├── gemini.ts            # Gemini AI API 통합
│   └── words.ts             # 랜덤 단어 목록
├── App.tsx                  # 메인 게임 로직
├── App.css
└── main.tsx
```

## 🎨 기능

- ✅ 30개 이상의 랜덤 주제 단어
- ✅ 마우스로 자유롭게 그림 그리기
- ✅ Gemini AI를 통한 실시간 이미지 분석
- ✅ 점수 추적 시스템
- ✅ 아름다운 그라디언트 UI
- ✅ 반응형 디자인

## 📝 라이센스

MIT
