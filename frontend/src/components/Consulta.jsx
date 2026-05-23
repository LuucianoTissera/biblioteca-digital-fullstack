import React, { useEffect, useState } from "react";
import axios from "axios";
import EditarModelo from "./Formulario";
import FormularioNuevo from "./FormularioNuevo";
import Listado from "./Listado"; // Importamos el nuevo componente separado

function Consulta() {
  const [modelos, setModelos] = useState([]); // Lista de cosas que vamos a mostrar
  const [buscador, setBuscador] = useState(""); // Busqueda
  const [error, setError] = useState(null); // Por si pasa un error
  const [modeloEditar, setModeloEditar] = useState(null); // Modelo a editar
  const [mostrarModal, setMostrarModal] = useState(false); // Para mostrar o esconder la ventana de edición
  const [mostrarNuevoModal, setMostrarNuevoModal] = useState(false); // Mostrar o esconder ventana de registro

  // Pide la lista completa de modelos
  const recuperarLista = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/modelos");
      setModelos(res.data);
      setError(null);
    } catch {
      setError("Error al cargar los datos");
    }
  };

// Busca modelos por nombre o por ID
  
  // Si está vacío recupera toda la lista
  const buscarModelos = async () => {
    if (buscador.trim() === "") {
      recuperarLista();
      return;
    }

    try {
      setError(null);
      // Si es un ID 
      if (/^\d+$/.test(buscador.trim())) {
        const res = await axios.get(
          `http://localhost:3000/api/modelos/${buscador.trim()}`
        );
        setModelos(res.data ? [res.data] : []);
      }
      // Si no es un ID, busca por nombre
      else {
        const res = await axios.get(
          `http://localhost:3000/api/modelos?search=${encodeURIComponent(
            buscador.trim()
          )}`
        );
        setModelos(res.data);
      }
    } catch {
      setError("No se encontraron resultados");
      setModelos([]);
    } 
  };

  //Cuando la página se carga, recuperamos la lista completa de modelos
  useEffect(() => {
    recuperarLista();
  }, []);

  // Función para manejar la búsqueda
  const handleActualizarBusqueda = (e) => setBuscador(e.target.value);
  const handleBuscar = (e) => {
    e.preventDefault();
    buscarModelos();
  };

  // Función para manejar el evento de NUEVO
  const handleAgregarNuevo = () => {
    //
    setMostrarNuevoModal(true);
  };

  // Función para manejar el evento ELIMINAR
  const handleEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro que querés eliminar este libro?"))
      return;

    try {
      await axios.delete(`http://localhost:3000/api/modelos/${id}`);
      setModelos(modelos.filter((modelo) => modelo.IdModelo !== id));
    } catch {
      alert("Error al eliminar el recurso");
    }
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">Gestión de Libros</h2>

      <form className="d-flex mb-3" onSubmit={handleBuscar}>
        <input
          className="form-control me-2"
          type="search"
          placeholder="Buscar por texto o ID..."
          value={buscador}
          onChange={handleActualizarBusqueda}
        />
        <button className="btn btn-primary" type="submit">
          Buscar
        </button>
      </form>

      <div className="mb-3 text-center">
        <button className="btn btn-success" onClick={handleAgregarNuevo}>
          Agregar Nuevo
        </button>
      </div>

      {error && <p className="text-danger">{error}</p>}

      <Listado
        modelos={modelos}
        onEditar={(modelo) => {
          setModeloEditar(modelo);
          setMostrarModal(true);
        }}
        onEliminar={handleEliminar}
      />

      {mostrarModal && modeloEditar && (
        <EditarModelo
          modelo={modeloEditar}
          onClose={() => setMostrarModal(false)}
          onSubmit={async (data) => {
            try {
              await axios.put(
                `http://localhost:3000/api/modelos/${modeloEditar.IdModelo}`,
                data
              );
              setModelos((prev) =>
                prev.map((m) =>
                  m.IdModelo === modeloEditar.IdModelo ? { ...m, ...data } : m
                )
              );
              setMostrarModal(false);
            } catch {
              alert("Error al guardar los cambios");
            }
          }}
        />
      )}

      {mostrarNuevoModal && (
        <FormularioNuevo
          onClose={() => setMostrarNuevoModal(false)}
          onSubmit={async (data) => {
            try {
              const res = await axios.post(
                "http://localhost:3000/api/modelos",
                data
              );
              setModelos((prev) => [...prev, res.data]);
              setMostrarNuevoModal(false);
            } catch {
              alert("Error al crear el recurso");
            }
          }}
        />
      )}
    </div>
  );
}

export default Consulta;


