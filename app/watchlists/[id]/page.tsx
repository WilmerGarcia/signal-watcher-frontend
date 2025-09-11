"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getEvents, updateEvent } from "../../lib/api"; // Asegúrate de que `updateEvent` esté disponible en tu API
import { Event, Pagination } from "../../types/types";
import Header from "../../components/Header";
import Footer from "../../components/Footer";


const getSeverityColor = (severity: "BAJA" | "MEDIA" | "ALTA" | "CRÍTICA") => {
  switch (severity) {
    case "BAJA":
      return "bg-yellow-300";
    case "MEDIA":
      return "bg-blue-300";
    case "ALTA":
      return "bg-red-300";
    case "CRÍTICA":
      return "bg-purple-300";
    default:
      return "bg-gray-300";
  }
};

// Función para obtener el color según el estado
const getStateColor = (state: "NUEVO" | "EN_PROGRESO" | "RESUELTO" | "DESCARTADO") => {
  switch (state) {
    case "NUEVO":
      return "bg-gray-300";
    case "EN_PROGRESO":
      return "bg-blue-300";
    case "RESUELTO":
      return "bg-green-300";
    case "DESCARTADO":
      return "bg-red-300";
    default:
      return "bg-gray-300";
  }
};

export default function WatchListDetail() {
  const { id } = useParams();

  const [events, setEvents] = useState<Event[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [severityFilter, setSeverityFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  // Cargar los eventos con los filtros aplicados
  useEffect(() => {
    if (!id) return;

    // Obtener los eventos con los filtros aplicados
    getEvents({
      watchListId: id as string,
      label: stateFilter,
      severity: severityFilter,
      page,
      limit: 6,
    }).then((res: Pagination<Event>) => {
      setEvents(res.data);
      setTotalPages(res.pagination.totalPages);
    });
  }, [id, page, stateFilter, severityFilter]);

  const handleStateChange = async (eventId: string, newState: string) => {
    try {
      await updateEvent(eventId, newState);
      // Actualizar el estado localmente
      setEvents(events.map(event =>
        event.id === eventId ? { ...event, state: newState } : event
      ));
        } catch (err: unknown) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <main className="flex-grow py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Filtros */}
          <div className="flex space-x-4 mb-6">
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="p-2 border border-gray-300 rounded"
            >
              <option value="">Filtrar por Estado</option>
              <option value="NUEVO">NUEVO</option>
              <option value="EN_PROGRESO">EN PROGRESO</option>
              <option value="RESUELTO">RESUELTO</option>
              <option value="DESCARTADO">DESCARTADO</option>
            </select>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="p-2 border border-gray-300 rounded"
            >
              <option value="">Filtrar por severidad</option>
              <option value="BAJA">BAJA</option>
              <option value="MEDIA">MEDIA</option>
              <option value="ALTA">ALTA</option>
              <option value="CRÍTICA">CRÍTICA</option>
            </select>
          </div>

          {/* Lista de eventos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.length === 0 ? (
              <div className="text-center text-gray-500">
                <p>No hay eventos disponibles.</p>
              </div>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className={`shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 ${getSeverityColor(ev.severity as "BAJA" | "MEDIA" | "ALTA" | "CRÍTICA")} ${getStateColor(ev.state as "NUEVO" | "EN_PROGRESO" | "RESUELTO" | "DESCARTADO")}`}
                >
                  <h3 className="text-xl font-semibold">{ev.summary || ev.rawContent}</h3>
                  <p className="text-gray-600">
                    Severidad: <span className="font-medium">{ev.severity}</span>
                  </p>
                  <p className="text-gray-600">
                    Estado: <span className="font-medium">{ev.state}</span>
                  </p>

                  {/* Cambiar el estado */}
                  <div className="mt-4">
                    <label className="text-sm font-medium">Cambiar Estado:</label>
                    <select
                      value={ev.state || "NUEVO"}
                      onChange={(e) => handleStateChange(ev.id, e.target.value)}
                      className="mt-2 p-2 border border-gray-300 rounded-md"
                    >
                      <option value="NUEVO">NUEVO</option>
                      <option value="EN_PROGRESO">EN PROGRESO</option>
                      <option value="RESUELTO">RESUELTO</option>
                      <option value="DESCARTADO">DESCARTADO</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Paginación */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="bg-blue-500 text-white py-2 px-4 rounded disabled:bg-gray-400"
            >
              Prev
            </button>
            <span className="text-xl font-medium">
              {page} / {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="bg-blue-500 text-white py-2 px-4 rounded disabled:bg-gray-400"
            >
              Next
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}