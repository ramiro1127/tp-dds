import React, { useEffect, useState } from "react";
import { sucursalesService } from "../../services/sucursales.service";

function Sucursales() {
  const [filtro, setFiltro] = useState({ pais: "", ciudad: "", barrio: "" });
  const [items, setItems] = useState([]);
  const [listas, setListas] = useState({ paises: [], ciudades: [], barrios: [] });
  const [mostrarAlta, setMostrarAlta] = useState(false);
  const [nuevo, setNuevo] = useState({ nombre: "", pais: "", ciudad: "", barrio: "", direccion: "" });

  useEffect(() => {
    async function init() {
      const l = await sucursalesService.listarFiltros();
      setListas(l);
      setItems(await sucursalesService.buscar(filtro));
    }
    init();
  }, []);

  async function buscar() {
    setItems(await sucursalesService.buscar(filtro));
  }

  function onChange(e) {
    const { name, value } = e.target;
    setFiltro((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div>
      <div className="tituloPagina">Sucursales</div>

      <form>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-4 col-md-2">
              <label className="col-form-label" htmlFor="pais">País:</label>
            </div>
            <div className="col-sm-8 col-md-4">
              <input
                name="pais"
                value={filtro.pais}
                onChange={onChange}
                list="lst-paises"
                className="form-control"
                placeholder="Argentina, Chile..."
              />
              <datalist id="lst-paises">
                {listas.paises.map((x) => (
                  <option key={x} value={x} />
                ))}
              </datalist>
            </div>

            <div className="col-sm-4 col-md-2">
              <label className="col-form-label" htmlFor="ciudad">Ciudad:</label>
            </div>
            <div className="col-sm-8 col-md-4">
              <input
                name="ciudad"
                value={filtro.ciudad}
                onChange={onChange}
                list="lst-ciudades"
                className="form-control"
                placeholder="Córdoba, Buenos Aires..."
              />
              <datalist id="lst-ciudades">
                {listas.ciudades.map((x) => (
                  <option key={x} value={x} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="row mt-2">
            <div className="col-sm-4 col-md-2">
              <label className="col-form-label" htmlFor="barrio">Barrio:</label>
            </div>
            <div className="col-sm-8 col-md-4">
              <input
                name="barrio"
                value={filtro.barrio}
                onChange={onChange}
                list="lst-barrios"
                className="form-control"
                placeholder="Centro, Palermo..."
              />
              <datalist id="lst-barrios">
                {listas.barrios.map((x) => (
                  <option key={x} value={x} />
                ))}
              </datalist>
            </div>

            <div className="col-sm-12 col-md-6 text-center text-md-start mt-2 mt-md-0">
              <button type="button" className="btn btn-primary" onClick={buscar}>
                <i className="fa fa-search"></i> Buscar
              </button>
              <button type="button" className="btn btn-primary ms-2" onClick={() => setMostrarAlta(true)}>
                <i className="fa fa-plus"></i> Agregar
              </button>
            </div>
          </div>
        </div>
      </form>

      {mostrarAlta && (
        <form className="mb-3">
          <div className="container-fluid">
            <div className="row g-2">
              <div className="col-12 col-md-3">
                <label className="col-form-label">Nombre</label>
                <input className="form-control" value={nuevo.nombre} onChange={(e)=>setNuevo({...nuevo, nombre:e.target.value})} />
              </div>
              <div className="col-6 col-md-2">
                <label className="col-form-label">País</label>
                <input className="form-control" value={nuevo.pais} onChange={(e)=>setNuevo({...nuevo, pais:e.target.value})} />
              </div>
              <div className="col-6 col-md-2">
                <label className="col-form-label">Ciudad</label>
                <input className="form-control" value={nuevo.ciudad} onChange={(e)=>setNuevo({...nuevo, ciudad:e.target.value})} />
              </div>
              <div className="col-6 col-md-2">
                <label className="col-form-label">Barrio</label>
                <input className="form-control" value={nuevo.barrio} onChange={(e)=>setNuevo({...nuevo, barrio:e.target.value})} />
              </div>
              <div className="col-6 col-md-3">
                <label className="col-form-label">Dirección</label>
                <input className="form-control" value={nuevo.direccion} onChange={(e)=>setNuevo({...nuevo, direccion:e.target.value})} />
              </div>
              <div className="col-12 text-center text-md-start">
                <button type="button" className="btn btn-primary me-2" onClick={async ()=>{
                  await sucursalesService.agregar(nuevo);
                  setItems(await sucursalesService.buscar(filtro));
                  setMostrarAlta(false);
                  setNuevo({ nombre: "", pais: "", ciudad: "", barrio: "", direccion: "" });
                }}>
                  <i className="fa fa-check"></i> Grabar
                </button>
                <button type="button" className="btn btn-warning" onClick={()=> setMostrarAlta(false)}>
                  <i className="fa fa-undo"></i> Cancelar
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      <div className="table-responsive">
        <table className="table table-hover table-sm table-bordered table-striped">
          <thead>
            <tr>
              <th style={{width: "10%"}}>ID</th>
              <th style={{width: "30%"}}>Nombre</th>
              <th style={{width: "15%"}}>País</th>
              <th style={{width: "20%"}}>Ciudad</th>
              <th style={{width: "15%"}}>Barrio</th>
              <th style={{width: "40%"}}>Dirección</th>
            </tr>
          </thead>
          <tbody>
            {items.map((x) => (
              <tr key={x.id}>
                <td>{x.id}</td>
                <td>{x.nombre}</td>
                <td>{x.pais}</td>
                <td>{x.ciudad}</td>
                <td>{x.barrio}</td>
                <td>{x.direccion}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No se encontraron sucursales</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { Sucursales };
