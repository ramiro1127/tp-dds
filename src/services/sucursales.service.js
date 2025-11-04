const sucursalesData = [
  { id: 1, nombre: "Sucursal Centro", pais: "Argentina", ciudad: "Córdoba", barrio: "Centro", direccion: "Av. Colón 123" },
  { id: 2, nombre: "Sucursal Nueva Córdoba", pais: "Argentina", ciudad: "Córdoba", barrio: "Nueva Córdoba", direccion: "Independencia 456" },
  { id: 3, nombre: "Sucursal Norte", pais: "Argentina", ciudad: "Córdoba", barrio: "Alberdi", direccion: "Av. Castro Barros 789" },
  { id: 4, nombre: "Sucursal Palermo", pais: "Argentina", ciudad: "Buenos Aires", barrio: "Palermo", direccion: "Scalabrini Ortiz 333" },
  { id: 5, nombre: "Sucursal Centro", pais: "Chile", ciudad: "Santiago", barrio: "Centro", direccion: "Av. Alameda 1200" },
  { id: 6, nombre: "Sucursal Providencia", pais: "Chile", ciudad: "Santiago", barrio: "Providencia", direccion: "Av. Providencia 2400" },
  { id: 7, nombre: "Sucursal Centro", pais: "Uruguay", ciudad: "Montevideo", barrio: "Centro", direccion: "18 de Julio 1010" },
];

function uniqueValues(array, key) {
  return [...new Set(array.map((x) => x[key]))].sort();
}

async function listarFiltros() {
  return {
    paises: uniqueValues(sucursalesData, "pais"),
    ciudades: uniqueValues(sucursalesData, "ciudad"),
    barrios: uniqueValues(sucursalesData, "barrio"),
  };
}

async function buscar({ pais = "", ciudad = "", barrio = "" }) {
  const p = pais.toLowerCase();
  const c = ciudad.toLowerCase();
  const b = barrio.toLowerCase();
  return sucursalesData.filter(
    (x) =>
      (p ? x.pais.toLowerCase().includes(p) : true) &&
      (c ? x.ciudad.toLowerCase().includes(c) : true) &&
      (b ? x.barrio.toLowerCase().includes(b) : true)
  );
}

async function agregar(item) {
  const nextId = Math.max(...sucursalesData.map((x) => x.id)) + 1;
  const nuevo = {
    id: nextId,
    nombre: "",
    pais: "",
    ciudad: "",
    barrio: "",
    direccion: "",
    ...item,
  };
  sucursalesData.push(nuevo);
  return nuevo;
}

export const sucursalesService = { buscar, listarFiltros, agregar };
