# 할일 관리 앱

이 프로젝트는 [말빛(Malbit)](https://www.latpeed.com)으로 생성되었습니다.

## 🚀 시작하기

```bash
# 패키지 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 빌드 미리보기
npm run preview
```

## 📁 프로젝트 구조

```
├── public/          # 정적 파일
├── src/
│   ├── components/  # React 컴포넌트
│   ├── App.jsx      # 메인 앱 컴포넌트
│   ├── main.jsx     # 엔트리 포인트
│   └── index.css    # 글로벌 스타일
├── index.html       # HTML 템플릿
└── vite.config.js   # Vite 설정
```

## 🛠 기술 스택

- **React 18** - UI 라이브러리
- **Vite** - 빌드 도구
- **Tailwind CSS** - 스타일링
- **Lucide React** - 아이콘
- **Supabase** - 클라우드 데이터 저장 (익명 인증 + RLS)

## ✨ 주요 기능

- 할일 추가 / 완료 체크 / 삭제
- 더블클릭(또는 연필 아이콘)으로 할일 인라인 수정
- 전체 / 진행중 / 완료 필터링
- 완료된 할일 일괄 삭제
- Supabase 클라우드 동기화 (연결 실패 시 localStorage로 자동 폴백)

## ☁️ 클라우드 동기화

앱이 시작되면 Supabase에 익명 로그인하여 할일을 클라우드에 저장합니다.
헤더의 배지로 현재 상태를 확인할 수 있습니다:

- **클라우드 동기화**: Supabase에 연결됨, 기기의 익명 계정으로 저장
- **로컬 저장**: 연결 실패, 이 브라우저의 localStorage에만 저장

> ⚠️ 익명 로그인이 동작하려면 Supabase 대시보드에서
> **Authentication → Sign In / Providers → Allow anonymous sign-ins**를 켜야 합니다.
> 꺼져 있으면 앱은 자동으로 로컬 저장 모드로 동작합니다.

## 📄 라이선스

MIT License

---

*말빛으로 생성됨*
