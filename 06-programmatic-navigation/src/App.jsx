import { useState } from 'react';
import { Link, Route, Routes, useNavigate } from 'react-router';

function HomePage() {
  return (
    <section className="panel">
      <h2>홈</h2>
      <Link to="/login">로그인하기</Link>
    </section>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (input === 'winverse') {
      console.log('로그인');
      navigate('/dashboard', { replace: true });
    } else {
      console.log('이름과 비밀번호가 일치하지 않습니다.');
    }
  };

  return (
    <section className="panel">
      <h2>로그인</h2>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="이름"
          name="name"
          placeholder="이름"
          required={true}
          onChange={(event) => setInput(event.target.value)}
          value={input}
        />
        <button type="submit">로그인</button>
      </form>
      <p className="hint">제출 후 대시보드로 이동하도록 구현해 보세요.</p>
    </section>
  );
}

function DashboardPage() {
  return (
    <section className="panel">
      <h2>대시보드</h2>
      <p>로그인 후 이동할 화면입니다.</p>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>프로그래밍 방식으로 이동하기</h1>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}
