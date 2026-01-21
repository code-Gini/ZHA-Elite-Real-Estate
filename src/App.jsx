function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center px-10">
      <h1 className="text-2xl font-bold text-blue-600">ZHA Elite</h1>
      <ul className="flex gap-6 text-gray-600 font-medium">
        <li className="hover:text-blue-500 cursor-pointer">Home</li>
        <li className="hover:text-blue-500 cursor-pointer">Properties</li>
        <li className="hover:text-blue-500 cursor-pointer">About</li>
        <li className="hover:text-blue-500 cursor-pointer">Contact</li>
      </ul>
      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
        Login
      </button>
    </nav>
  );
}

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      
      <main className="p-10 flex justify-center">
        {/* Aapka Property Card yahan aayega */}
        <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white border border-gray-200">
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2 text-blue-600">Elite Villa</div>
            <p className="text-gray-700 text-base leading-relaxed">
              Modern villa available in the heart of the city with luxury amenities.
            </p>
          </div>
          <div className="px-6 pt-2 pb-6">
            <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold">
              $500,000
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}