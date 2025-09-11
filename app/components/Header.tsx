import { FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    router.push("/");
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, []);

  return (
    <header className="bg-blue-600 text-white py-4">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap">
        {/* Logo o título */}
        <h1 className="text-3xl font-bold">Watchlists</h1>

        {/* Menú en pantallas grandes */}
        <div className="hidden sm:flex items-center space-x-4">
          <FaUserCircle className="text-2xl" />
          <span className="font-semibold">{user ? `${user.name}` : ""}</span>
          
          {/* Botón de cerrar sesión en pantallas grandes */}
          <button
            onClick={handleLogout}
            className="text-white bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Cerrar sesión
          </button>
        </div>

        {/* Menú de hamburguesa para pantallas pequeñas */}
        <div className="sm:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
            {isMenuOpen ? <FaTimes className="text-3xl" /> : <FaBars className="text-3xl" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable en pantallas pequeñas */}
      <div
        className={`sm:hidden ${isMenuOpen ? "block" : "hidden"} bg-blue-600 text-white py-4 mt-4 space-y-4`}
      >
        <div className="flex items-center justify-center px-4">
          <FaUserCircle className="text-2xl" />
          <span className="font-semibold m-2">{user ? `${user.name}` : ""}</span>
        </div>

        {/* Botón de cerrar sesión en el menú hamburguesa */}
        <button
          onClick={handleLogout}
          className="w-full text-center bg-red-600 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
