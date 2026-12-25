import { Routes, Route, Link } from 'react-router';
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import { useState } from 'react';
import Layout from './components/Layout';

export default function App() {
  const [value, setValue] = useState(0);
  return (
    <Layout>
      <div className="app">
        <h1>기본 라우팅</h1>
        <div>value: {value}</div>
        <button onClick={() => setValue((prev) => prev + 1)}>증가</button>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </Layout>
  );
}
