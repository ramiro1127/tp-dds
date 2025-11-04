import "./App.css";
import { Inicio } from "./components/Inicio";
import { Categorias } from "./components/Categorias";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Menu } from "./components/Menu";
import { Footer } from "./components/Footer";
import { Productos } from "./components/productos/Productos";
import { ModalDialog } from "./components/ModalDialog";
import { Usuarios } from "./components/Usuarios";
import { RequireAuth } from "./components/RequiereAuth";
import { Login } from "./components/login/Login";
import { Ofertas } from "./components/ofertas/Ofertas";
import { Sucursales } from "./components/sucursales/Sucursales";

function App() {
  return (
    <>
      <BrowserRouter>
        <ModalDialog />
        <Menu />
        <div className="divBody">
          <Routes>
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/articulos" element={<Navigate to="/productos" replace />} />
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/sucursales" element={<Sucursales />} />
            <Route
              path="/usuarios"
              element={
                <RequireAuth>
                  <Usuarios />
                </RequireAuth>
              }
            />
            <Route path="/login/:componentFrom" element={<Login />} />
            <Route path="*" element={<Navigate to="/inicio" replace />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}
export default App;
