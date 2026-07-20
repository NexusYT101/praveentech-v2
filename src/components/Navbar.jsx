function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
      <h1 className="text-2xl font-bold text-cyan-400">
        Praveen Web Studio
      </h1>

      <ul className="flex gap-8 text-white">
        <li className="cursor-pointer hover:text-cyan-400">Home</li>
        <li className="cursor-pointer hover:text-cyan-400">Services</li>
        <li className="cursor-pointer hover:text-cyan-400">Portfolio</li>
        <li className="cursor-pointer hover:text-cyan-400">Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
