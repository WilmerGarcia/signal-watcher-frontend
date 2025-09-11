"use client";
import { useEffect, useState } from "react";
import { getWatchLists, createWatchList, deleteWatchList, updateWatchList, analyzeText, simulateEvent } from "../lib/api";
import { WatchList, Pagination } from "../types/types";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CreateWatchListModal from "../components/WatchListModal";
import { ToastContainer, toast } from "react-toastify"; // Importa ToastContainer y toast
import "react-toastify/dist/ReactToastify.css"; // Importa los estilos de los toasts

export default function HomePage() {
  const [watchlists, setWatchlists] = useState<WatchList[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWatchList, setEditingWatchList] = useState<WatchList | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    getWatchLists(page).then((res: Pagination<WatchList>) => {
      setWatchlists(res.data);
      setTotalPages(res.pagination.totalPages);
    });
  }, [page]);

  const handleCreate = async (name: string, keywords: string[]) => {
    try {
      const res = await createWatchList(name, keywords);
      toast.success(`Watchlist creada: ${res.name}`); // Mostrar toast de éxito
      getWatchLists(1).then((res: Pagination<WatchList>) => {
        setWatchlists(res.data);
        setTotalPages(res.pagination.totalPages);
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(`Error: ${err.message}`); // Mostrar toast de error
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta Watchlist?")) {
      try {
        await deleteWatchList(id);
        toast.success("Watchlist eliminada.");
        getWatchLists(1).then((res: Pagination<WatchList>) => {
          setWatchlists(res.data);
          setTotalPages(res.pagination.totalPages);
        });
      } catch (err: unknown) {
        if (err instanceof Error) {
          toast.error(`Error: ${err.message}`);
        } else {
          toast.error("An unexpected error occurred.");
        }
      }
    }
  };

  const handleEdit = (id: string, name: string, keywords: string[], createdAt: string = new Date().toISOString()) => {
    setEditingWatchList({ id, name, keywords, createdAt });
    setIsModalOpen(true);
  };

  const handleUpdate = async (id: string, updatedName: string, updatedKeywords: string[]) => {
    try {
      await updateWatchList(id, updatedName, updatedKeywords);
      toast.success("Watchlist actualizada.");
      setPage(1); // Refresh the list
      setIsModalOpen(false);
      setEditingWatchList(null); // Clear editing data
      getWatchLists(1).then((res: Pagination<WatchList>) => {
        setWatchlists(res.data);
        setTotalPages(res.pagination.totalPages);
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(`Error: ${err.message}`);
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  // Función para generar texto aleatorio desde la ia
  const generarTextoAleatorio = async () => {
    const randomText = await simulateEvent();
    console.log(randomText);
    return randomText;
  };

  // Función para simular eventos
  const handleSimularEventos = async () => {
    setIsSimulating(true);
    const interval = setInterval(async () => {
      const textoAleatorio = await generarTextoAleatorio();
      try {
        await analyzeText(textoAleatorio);
        getWatchLists(1).then((res: Pagination<WatchList>) => {
          setWatchlists(res.data);
          setTotalPages(res.pagination.totalPages);
        });
      } catch {
        toast.error("Hubo un error al analizar el evento."); // Mostrar mensaje de error
      }
    }, 5000);

    setTimeout(() => {
      clearInterval(interval);
      setIsSimulating(false);
    }, 30000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <main className="flex-grow py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Botones de crear Watchlist y simular eventos */}
          <div className="mt-8 flex justify-start space-x-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700"
            >
              Crear nueva Watchlist
            </button>
            <button
              onClick={handleSimularEventos}
              disabled={isSimulating}
              className="bg-green-600 text-white py-3 px-6 rounded hover:bg-green-700 disabled:bg-gray-400"
            >
              {isSimulating ? "Simulando por favor espere..." : "Iniciar simulación de eventos de ataque"}
            </button>
          </div>

          {/* Watchlists */}
          <div className="space-y-4 mt-8">
            {watchlists.map((wl) => (
              <div key={wl.id} className="bg-white shadow-lg rounded-lg p-4 flex justify-between items-center">
                <div>
                  <Link href={`/watchlists/${wl.id}`} className="text-xl text-blue-600 hover:underline">
                    {wl.name}
                  </Link>
                  <div className="text-sm text-gray-600">Palabras Clave: {wl.keywords.join(", ")}</div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(wl.id, wl.name, wl.keywords, wl.createdAt)}
                    className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(wl.id)}
                    className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Paginación */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="bg-blue-500 text-white py-2 px-4 rounded disabled:bg-gray-400"
            >
              Atrás
            </button>
            <span className="text-xl">
              {page}/{totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="bg-blue-500 text-white py-2 px-4 rounded disabled:bg-gray-400"
            >
              Siguiente
            </button>
          </div>
        </div>
      </main>
      <Footer />

      {/* Create or Edit Watchlist Modal */}
      <CreateWatchListModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingWatchList(null); // Clear editing data when closing
        }}
        onCreate={handleCreate}
        onEdit={handleUpdate}
        initialData={editingWatchList ?? undefined}
      />
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} />
    </div>
  );
}
