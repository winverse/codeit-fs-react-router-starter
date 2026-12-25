import { useEffect, useState } from 'react';
import { Link, Route, Routes, useParams } from 'react-router';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const fetchPost = async (postId) => {
  const response = await fetch(`${BASE_URL}/posts/${postId}`);

  if (!response.ok) {
    throw new Error('에러');
  }

  return response.json();
};

const fetchPosts = async () => {
  const response = await fetch(`${BASE_URL}/posts?_limit=12`);

  if (!response.ok) {
    throw new Error('에러');
  }
  return response.json();
};

function PostListPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      const data = await fetchPosts();
      setPosts(data);
    };

    getPosts();
  }, []);

  return (
    <section className="panel">
      <h2>게시글</h2>
      <ul className="card-list">
        {posts.map((post) => (
          <li className="card" key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
      <p className="hint">
        게시글별 Link와 :postId 경로, useParams를 추가해 보세요.
      </p>
    </section>
  );
}

function PostDetailPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const getPost = async () => {
      const post = await fetchPost(postId);
      setPost(post);
    };

    getPost();
  }, [postId]);

  if (!post) return <>찾을 수 없는 게시글 입니다.</>;

  return (
    <>
      <div>id: {post.id}</div>
      <div>title: {post.title}</div>
      <div>body: {post.body}</div>
    </>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>동적 라우팅</h1>
      <Routes>
        <Route path="/" element={<PostListPage />} />
        <Route path="/posts" element={<PostListPage />} />
        <Route path="/posts/:postId" element={<PostDetailPage />} />
      </Routes>
    </div>
  );
}
