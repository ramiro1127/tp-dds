import React, { useEffect, useState } from "react";
import { ofertasService } from "../../services/ofertas.service";

function Ofertas() {
  const [dia, setDia] = useState(ofertasService.diaHoy());
  const [items, setItems] = useState([]);
  const [mostrarAlta, setMostrarAlta] = useState(false);
  const [nuevo, setNuevo] = useState({ nombre: "", precio: "", antes: "", badge: "" });

  useEffect(() => {
    async function cargar() {
      setItems(await ofertasService.getPorDia(dia));
    }
    cargar();
  }, [dia]);

  const dias = [
    { v: "lunes", t: "Lunes" },
    { v: "martes", t: "Martes" },
    { v: "miercoles", t: "Miércoles" },
    { v: "jueves", t: "Jueves" },
    { v: "viernes", t: "Viernes" },
    { v: "sabado", t: "Sábado" },
    { v: "domingo", t: "Domingo" },
  ];

  function descuento(item) {
    if (!item.antes || !item.precio) return "";
    const dif = Math.round((1 - item.precio / item.antes) * 100);
    return `-${dif}%`;
  }

  return (
    <div>
      <div className="tituloPagina">Ofertas por día</div>

      <form className="mb-3">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-sm-4 col-md-2">
              <label className="col-form-label">Día:</label>
            </div>
            <div className="col-sm-8 col-md-4">
              <select
                className="form-control"
                value={dia}
                onChange={(e) => setDia(e.target.value)}
              >
                {dias.map((d) => (
                  <option key={d.v} value={d.v}>{d.t}</option>
                ))}
              </select>
            </div>
            <div className="col-sm-12 col-md-6 text-center text-md-start mt-2 mt-md-0">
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
              <div className="col-12 col-md-3">
                <label className="col-form-label">Producto</label>
                <input className="form-control" value={nuevo.nombre} onChange={(e)=>setNuevo({...nuevo, nombre:e.target.value})} />
              </div>
              <div className="col-6 col-md-2">
                <label className="col-form-label">Precio</label>
                <input type="number" step=".01" className="form-control" value={nuevo.precio} onChange={(e)=>setNuevo({...nuevo, precio:e.target.value})} />
              </div>
              <div className="col-6 col-md-2">
                <label className="col-form-label">Antes</label>
                <input type="number" step=".01" className="form-control" value={nuevo.antes} onChange={(e)=>setNuevo({...nuevo, antes:e.target.value})} />
              </div>
              <div className="col-6 col-md-2">
                <label className="col-form-label">Badge</label>
                <input className="form-control" value={nuevo.badge} onChange={(e)=>setNuevo({...nuevo, badge:e.target.value})} placeholder="-20% / Oferta" />
              </div>
              <div className="col-6 col-md-3 text-center text-md-start">
                <button type="button" className="btn btn-primary me-2" onClick={async ()=>{
                  const precio = parseFloat(nuevo.precio || 0);
                  const antes = nuevo.antes !== "" ? parseFloat(nuevo.antes) : null;
                  await ofertasService.agregar(dia, { nombre: nuevo.nombre, precio, antes, badge: nuevo.badge });
                  setItems(await ofertasService.getPorDia(dia));
                  setNuevo({ nombre: "", precio: "", antes: "", badge: "" });
                  setMostrarAlta(false);
                }}>
                  <i className="fa fa-check"></i> Grabar
                </button>
                <button type="button" className="btn btn-warning" onClick={()=>{ setMostrarAlta(false); }}>
                  <i className="fa fa-undo"></i> Cancelar
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {items && items.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-hover table-sm table-bordered table-striped">
            <thead>
              <tr>
                <th>Producto</th>
                <th className="text-end">Precio</th>
                <th className="text-end">Antes</th>
                <th className="text-center">Descuento</th>
                <th className="text-center">Badge</th>
              </tr>
            </thead>
            <tbody>
              {items.map((x) => (
                <tr key={x.id}>
                  <td>{x.nombre}</td>
                  <td className="text-end">${x.precio.toLocaleString()}</td>
                  <td className="text-end">{x.antes ? `$${x.antes.toLocaleString()}` : "-"}</td>
                  <td className="text-center">{descuento(x)}</td>
                  <td className="text-center">{x.badge || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info mensajesAlert">No hay ofertas para este día.</div>
      )}
    </div>
  );
}

export { Ofertas };
