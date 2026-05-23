import React from "react";

export default function Listado({ modelos, onEditar, onEliminar }) {
  return (
    <table className="table table-striped table-bordered">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Titulo</th>
          <th>Autor</th>
          <th>Año Publicación</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {modelos.length === 0 && (
          <tr>
            <td colSpan="5" className="text-center">No hay resultados</td>
          </tr>
        )}
        {modelos.map((modelo) => (
          <tr key={modelo.IdModelo}>
            <td>{modelo.IdModelo}</td>
            <td>{modelo.Titulo}</td>
            <td>{modelo.Autor}</td>
            <td>{modelo.AnioPublicacion}</td>
            <td>
              <button className="btn btn-warning btn-sm me-2" onClick={() => onEditar(modelo)}>
                Editar
              </button>
              <button className="btn btn-danger btn-sm" onClick={() => onEliminar(modelo.IdModelo)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
