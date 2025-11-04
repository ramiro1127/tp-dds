import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ofertasService } from "../services/ofertas.service";

function Inicio() {
  const [ofertas, setOfertas] = useState([]);

  useEffect(() => {
    async function cargar() {
      const hoy = await ofertasService.getHoy();
      setOfertas(hoy);
    }
    cargar();
  }, []);

  return (
    <>
      <div className="hero mt-4">
        <div className="hero-content">
          <h1 className="hero-title">Supermercado</h1>
          <p className="hero-subtitle">
            Gestioná productos, stock y usuarios de forma simple y rápida. Interfaz moderna con React + Bootstrap.
          </p>
          <div className="hero-cta">
            <Link to="/productos" className="btn btn-lg btn-primary">
              <i className="fa fa-search"> </i> Ver Productos
            </Link>
            <Link to="/categorias" className="btn btn-lg btn-ghost">
              <i className="fa fa-tags"> </i> Ver Categorías
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="tituloPagina">Ofertas de hoy</div>
        <div className="row">
          {ofertas && ofertas.length > 0 ? (
            ofertas.slice(0, 3).map((x) => (
              <div key={x.id} className="col-12 col-md-4 mb-3">
                <div className="card oferta-card h-100">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title m-0">{x.nombre}</h5>
                    <div className="mt-auto d-flex align-items-baseline gap-2">
                      <span className="oferta-precio">${x.precio.toLocaleString()}</span>
                      {x.antes && (
                        <span className="text-muted text-decoration-line-through small">${x.antes.toLocaleString()}</span>
                      )}
                      {x.badge && <span className="badge bg-success">{x.badge}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="alert alert-info mensajesAlert">No hay ofertas disponibles.</div>
          )}
        </div>
        <Link to="/ofertas" className="btn btn-primary">Ver todas las ofertas</Link>
      </div>
    </>
  );
}
export { Inicio };
