const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-black text-white p-4 text-center text-2xl font-bold">
        React CRUD App
      </header>

      <main className="p-6">{children}</main>

      <footer className="bg-black text-white text-center p-3 mt-10">
        © 2026 CRUD App
      </footer>
    </div>
  );
};

export default Layout;
