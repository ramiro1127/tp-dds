import React, { useState, useEffect } from "react";
import { categoriasMockService } from "../services/categorias-mock.service";

function Categorias() {
  const tituloPagina = "Categorias";
  const [categorias, setCategorias] = useState(null);
  const [mostrarAlta, setMostrarAlta] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState("");
  // cargar al montar el componente (solo una vez)
  useEffect(() => {
    BuscarCategorias();
  }, []);
  async function BuscarCategorias() {
    let data = await categoriasMockService.Buscar();
    setCategorias(data);
  }
  async function GrabarCategoria() {
    const nombre = (nuevoNombre || "").trim();
    if (!nombre) return;
    await categoriasMockService.Agregar({ Nombre: nombre });
    setNuevoNombre("");
    setMostrarAlta(false);
    await BuscarCategorias();
  }

  return (
    <div>
      <div className="tituloPagina">{tituloPagina}</div>

      <form className="mb-3">
        <div className="container-fluid">
          <div className="row align-items-end">
            <div className="col-sm-12 col-md-6">
              <button type="button" className="btn btn-primary" onClick={() => setMostrarAlta(true)}>
                <i className="fa fa-plus"></i> Agregar
              </button>
            </div>
          </div>
        </div>
      </form>

      {mostrarAlta && (
        <form className="mb-3">
          <div className="container-fluid">
            <div className="row g-2 align-items-end">
              <div className="col-12 col-md-6">
                <label className="col-form-label">Nombre</label>
                <input className="form-control" value={nuevoNombre} onChange={(e)=>setNuevoNombre(e.target.value)} />
              </div>
              <div className="col-12 col-md-6">
                <button type="button" className="btn btn-primary me-2" onClick={GrabarCategoria}>
                  <i className="fa fa-check"></i> Grabar
                </button>
                <button type="button" className="btn btn-warning" onClick={()=>{ setMostrarAlta(false); setNuevoNombre(""); }}>
                  <i className="fa fa-undo"></i> Cancelar
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th style={{ width: "40%" }}>IdCategoria</th>
            <th style={{ width: "60%" }}>Nombre</th>
          </tr>
        </thead>
        <tbody>
          {categorias &&
            categorias.map((categoria) => (
              <tr key={categoria.IdCategoria}>
                <td>{categoria.IdCategoria}</td>
                <td>{categoria.Nombre}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
export { Categorias };
