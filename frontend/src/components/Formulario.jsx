import React, { useEffect } from "react";
import { useForm } from "react-hook-form";


export default function EditarModelo ({ modelo, onClose, onSubmit }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: modelo,
  });

  // Reset al abrir el modal con los datos actuales
  useEffect(() => {
    reset(modelo);
  }, [modelo, reset]);

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      role="dialog"
      style={{ background: "#00000080" }}
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-header">
              <h5 className="modal-title">Editar Libro</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Título</label>
                <input
                  className="form-control"
                  {...register("Titulo", { required: true })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Autor</label>
                <input
                  className="form-control"
                  {...register("Autor", { required: true })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Año de Publicación</label>
                <input
                  type="number"
                  className="form-control"
                  {...register("AnioPublicacion", { required: true })}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="submit" className="btn btn-success">
                Guardar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onClose}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
