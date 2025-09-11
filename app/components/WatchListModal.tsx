import { useState, useEffect } from "react";

interface CreateWatchListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string, keywords: string[]) => void;
  onEdit: (id: string, name: string, keywords: string[]) => void;
  initialData?: { id: string; name: string; keywords: string[] };
}

const CreateWatchListModal: React.FC<CreateWatchListModalProps> = ({
  isOpen,
  onClose,
  onCreate,
  onEdit,
  initialData,
}) => {
  const [name, setName] = useState(initialData?.name || "");
  const [keywords, setKeywords] = useState(initialData?.keywords.join(", ") || "");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setKeywords(initialData.keywords.join(", "));
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (initialData) {
      onEdit(initialData.id, name, keywords.split(",").map((k) => k.trim()));
    } else {
      onCreate(name, keywords.split(",").map((k) => k.trim()));
    }
    setName("");
    setKeywords("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-transparent bg-opacity-80 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
        <h2 className="text-2xl font-semibold mb-4">{initialData ? "Editar" : "Crear"} Watchlist</h2>
        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded mb-4"
        />
        <input
          placeholder="Palabras claves (separadas por comas)"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded mb-4"
        />
        <div className="flex justify-between">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            {initialData ? "Actualizar" : "Crear"}
          </button>
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateWatchListModal;