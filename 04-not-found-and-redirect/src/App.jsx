import { Link, Navigate, Route, Routes } from 'react-router';

function HomePage() {
  return (
    <section className="panel">
      <h2>홈</h2>
      <p>이전 주소와 없는 주소를 눌러 현재 동작을 확인하세요.</p>
    </section>
  );
}

function ProfilePage() {
  return (
    <section className="panel">
      <h2>프로필</h2>
      <p>새 프로필 주소입니다.</p>
    </section>
  );
}

function LegacyProfilePage() {
  return (
    <section className="panel">
      <h2>구버전 프로필</h2>
      <p>옛날 프로필 주소입니다.</p>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section>
      <h2>없는 페이지 입니다.</h2>
      <button>
        <Link to="/">홈으로</Link>
      </button>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>리다이렉트와 Not Found</h1>
      <nav aria-label="예제 메뉴">
        <Link to="/">홈</Link>
        <Link to="/profile">프로필</Link>
        <Link to="/legacy-profile">이전 프로필 주소</Link>
        <Link to="/missing">없는 주소</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="/legacy-profile"
          element={<Navigate to="/profile" replace={true} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <p className="hint">
        Navigate 리다이렉트와 catch-all Route를 추가해 보세요.
      </p>
    </div>
  );
}
