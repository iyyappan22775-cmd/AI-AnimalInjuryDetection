function Header() {
  return (
    <header className="flex justify-between items-center px-8 py-4 
    bg-white/80 backdrop-blur-md border-b border-slate-200 sticky t`  1`op-0 z-50">

      {/* Logo */}
      <div className="flex items-center gap-2 text-slate-900 text-xl font-bold tracking-tight">
        <span className="text-2xl">🐾</span>
        Animal Injury Detection
      </div>

      {/* Navigation */}
      <nav>
        <ul className="flex items-center gap-10 text-slate-600 font-medium">
          <li className="hover:text-emerald-600 transition cursor-pointer">
            Home
          </li>
          <li className="hover:text-emerald-600 transition cursor-pointer">
            About
          </li>
          <li className="hover:text-emerald-600 transition cursor-pointer">
            Features
          </li>
          <li className="hover:text-emerald-600 transition cursor-pointer">
            Contact
          </li>
        </ul>
      </nav>

      {/* Button */}
      <button className="bg-emerald-600 text-white px-5 py-2 rounded-lg 
      font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition">
        Login
      </button>

    </header>
  );
}

export default Header;