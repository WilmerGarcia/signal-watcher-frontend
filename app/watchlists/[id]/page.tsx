"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getEvents, updateEvent } from "../../lib/api";
import { Event, Pagination, Severity, State } from "../../types/types"; 
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Función para obtener el color de fondo según la severidad
const getSeverityColor = (severity: Severity) => {
  switch (severity) {
    case "BAJA":
      return "bg-yellow-100 text-yellow-700";
    case "MEDIA":
      return "bg-blue-100 text-blue-700";
    case "ALTA":
      return "bg-red-100 text-red-700";
    case "CRÍTICA":
      return "bg-purple-100 text-purple-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

// Función para obtener el color del estado
const getStateBadgeColor = (state: State) => {
  switch (state) {
    case "NUEVO":
      return "bg-green-100 text-green-800";
    case "EN_PROGRESO":
      return "bg-yellow-100 text-yellow-800";
    case "RESUELTO":
      return "bg-blue-100 text-blue-800";
    case "DESCARTADO":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export default function WatchListDetail() {
  const { id } = useParams();

  const [events, setEvents] = useState<Event[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [severityFilter, setSeverityFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  // Cargar eventos con filtros aplicados
  useEffect(() => {
    if (!id) return;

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

  const handleStateChange = async (eventId: string, newState: State) => {
    try {
      await updateEvent(eventId, newState);
      setEvents(events.map(event =>
        event.id === eventId ? { ...event, state: newState } : event
      ));
      toast.success("¡Estado actualizado exitosamente!"); // Mensaje de éxito al cambiar el estado
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(`Error: ${err.message}`); // Mensaje de error con el mensaje del backend
      } else {
        toast.error("Ocurrió un error inesperado."); // Mensaje de error genérico
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-poppins text-gray-800">
      <Header />
      <main className="flex-grow py-10 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Filtros */}
          <div className="flex space-x-6 mb-8">
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value as State)}
              className="p-3 border-2 border-gray-300 rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="">Filtrar por Estado</option>
              <option value="NUEVO">NUEVO</option>
              <option value="EN_PROGRESO">EN PROGRESO</option>
              <option value="RESUELTO">RESUELTO</option>
              <option value="DESCARTADO">DESCARTADO</option>
            </select>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as Severity)}
              className="p-3 border-2 border-gray-300 rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="">Filtrar por Severidad</option>
              <option value="BAJA">BAJA</option>
              <option value="MEDIA">MEDIA</option>
              <option value="ALTA">ALTA</option>
              <option value="CRÍTICA">CRÍTICA</option>
            </select>
          </div>

          {/* Lista de eventos */}
          <div className="space-y-6">
            {events.length === 0 ? (
              <div className="text-center text-gray-500">
                <p>No hay eventos disponibles.</p>
              </div>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className={`shadow-xl rounded-lg p-6 hover:shadow-2xl transition-shadow duration-300 ${getSeverityColor(ev.severity as Severity)}`}
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{ev.summary}</h3>
                  <h4 className="text-l font-medium text-gray-700 mb-3">{ev.suggestion}</h4>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <p className="text-gray-600">
                      <strong>Severidad:</strong> <span className="font-medium">{ev.severity}</span>
                    </p>
                    <p className="text-gray-600"><strong>Estado:</strong></p>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStateBadgeColor(ev.state as State)}`}>
                        {ev.state}
                      </span>
                  </div>

                  {/* Cambiar estado */}
                  <div className="mt-6">
                    <label className="text-lg font-medium text-gray-700">Cambiar Estado:</label>
                    <select
                      value={ev.state || "NUEVO"}
                      onChange={(e) => handleStateChange(ev.id, e.target.value as State)}
                      className="mt-3 p-3 border-2 border-gray-300 rounded-xl shadow-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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
          <div className="flex justify-center items-center space-x-6 mt-8">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="bg-blue-600 text-white py-3 px-6 rounded-lg text-lg disabled:bg-gray-300"
            >
              Atrás
            </button>
            <span className="text-lg font-medium">
              Página {page} de {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="bg-blue-600 text-white py-3 px-6 rounded-lg text-lg disabled:bg-gray-300"
            >
              Siguiente
            </button>
          </div>
        </div>
      </main>
      <Footer />
      
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} />
    </div>
  );
}
