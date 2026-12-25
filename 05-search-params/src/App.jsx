import { useState } from 'react';
import { Route, Routes, useSearchParams } from 'react-router';

const products = [
  { id: 1, name: '키보드', price: 89000 },
  { id: 2, name: '마우스', price: 45000 },
  { id: 3, name: '모니터', price: 320000 },
  { id: 4, name: '마우스 패드', price: 18000 },
];

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get('keyword');
  const order = searchParams.get('order') ?? '';

  const [input, setInput] = useState(keyword);

  const handleSubmit = (event) => {
    event.preventDefault();

    const queries = new URLSearchParams(searchParams); // 현재 Query String { }
    if (input) {
      queries.set('keyword', input);
    } else {
      queries.delete('keyword');
    }

    setSearchParams(queries);
  };

  const handleOrder = (event) => {
    const queries = new URLSearchParams(searchParams);
    const nextOrder = event.target.value;

    if (['asc', 'desc'].includes(nextOrder)) {
      queries.set('order', nextOrder);
    } else {
      queries.delete('order');
    }

    setSearchParams(queries);
  };

  const result = products
    .filter((product) => (keyword ? product.name.includes(keyword) : true))
    .toSorted((a, b) => {
      if (!order) return 0;
      return order === 'asc' ? a.price - b.price : b.price - a.price;
    });

  return (
    <section className="panel">
      <h2>상품 검색</h2>
      <form onSubmit={(event) => handleSubmit(event)}>
        <input
          aria-label="검색어"
          name="keyword"
          placeholder="상품 이름"
          onChange={(event) => setInput(event.target.value)}
          value={input}
        />
        <button type="submit">검색</button>
        <select
          name="order"
          aria-label="정렬"
          value={order ?? ''}
          onChange={handleOrder}
        >
          <option value="">기본 순서</option>
          <option value="asc">낮은 가격순</option>
          <option value="desc">높은 가격순</option>
        </select>
      </form>
      <ul className="card-list">
        {result.map((product) => (
          <li className="card" key={product.id}>
            {product.name} · {product.price.toLocaleString()}원
          </li>
        ))}
      </ul>
      <p className="hint">
        useSearchParams로 검색어와 정렬 기준을 URL에 저장해 보세요.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>검색 파라미터</h1>
      <Routes>
        <Route path="/" element={<SearchPage />} />
      </Routes>
    </div>
  );
}
