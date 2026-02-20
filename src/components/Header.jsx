export default function Header({ count }) {
  return (
    <nav className="navbar">
      <h2>Vite-Store</h2>
      <div style={{fontSize: '1.2rem'}}>🛒 Cart: <b>{count}</b></div>
    </nav>
  );
}