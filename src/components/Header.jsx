function Header({ count }) {
  return (
    <header className="header">
      <h1 className="header-title">Tool Library</h1>
      <p className="header-count">{count} tools</p>
    </header>
  );
}

export default Header;
