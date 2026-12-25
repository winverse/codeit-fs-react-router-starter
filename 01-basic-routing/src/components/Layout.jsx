import { Link } from 'react-router';

function Layout({ children }) {
  return (
    <div style={{ background: 'gold', height: '100vh' }}>
      <header>
        <nav>
          <div>
            <Link to="/">홈 페이지</Link>
          </div>
          <div>
            <Link to="/about">소개 페이지</Link>
          </div>
        </nav>
      </header>
      {children}
    </div>
  );
}

export default Layout;
