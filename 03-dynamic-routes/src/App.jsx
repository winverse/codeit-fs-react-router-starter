import { Route, Routes } from 'react-router';

const posts = [
  { id: '1', title: 'React Router 시작하기' },
  { id: '2', title: '동적 라우팅 이해하기' },
  { id: '3', title: 'URL 파라미터 읽기' },
];

function PostListPage() {
  return (
    <section className="panel">
      <h2>게시글</h2>
      <ul className="card-list">
        {posts.map((post) => (
          <li className="card" key={post.id}>
            {post.title}
          </li>
        ))}
      </ul>
      <p className="hint">
        게시글별 Link와 :postId 경로, useParams를 추가해 보세요.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>동적 라우팅</h1>
      <Routes>
        <Route path="/" element={<PostListPage />} />
        <Route path="/posts" element={<PostListPage />} />
      </Routes>
    </div>
  );
}
