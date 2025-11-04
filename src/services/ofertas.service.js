const data = {
  lunes: [
    { id: 1, nombre: "Manzanas Red", precio: 799.99, antes: 999.99, badge: "-20%" },
    { id: 2, nombre: "Leche Entera 1L", precio: 649.0, antes: 749.0, badge: "Oferta" },
    { id: 3, nombre: "Fideos Spaghetti", precio: 399.0, antes: 499.0, badge: "-20%" }
  ],
  martes: [
    { id: 4, nombre: "Bananas", precio: 599.99, antes: 749.99, badge: "-20%" },
    { id: 5, nombre: "Yogur x4", precio: 1299.0, antes: 1599.0, badge: "Precio" },
    { id: 6, nombre: "Aceite 900ml", precio: 1999.0, antes: 2399.0, badge: "-17%" }
  ],
  miercoles: [
    { id: 7, nombre: "Tomates", precio: 899.0, antes: 1099.0, badge: "-18%" },
    { id: 8, nombre: "Queso Cremoso", precio: 3499.0, antes: 3999.0, badge: "Oferta" },
    { id: 9, nombre: "Arroz 1kg", precio: 1199.0, antes: 1399.0, badge: "-14%" }
  ],
  jueves: [
    { id: 10, nombre: "Cebolla", precio: 499.0, antes: 649.0, badge: "-23%" },
    { id: 11, nombre: "Manteca 200g", precio: 1399.0, antes: 1699.0, badge: "Precio" },
    { id: 12, nombre: "Harina 1kg", precio: 999.0, antes: 1199.0, badge: "-16%" }
  ],
  viernes: [
    { id: 13, nombre: "Asado de Tira", precio: 6999.0, antes: 7999.0, badge: "-12%" },
    { id: 14, nombre: "Cerveza Lata", precio: 899.0, antes: 1099.0, badge: "Precio" },
    { id: 15, nombre: "Papas 2kg", precio: 1799.0, antes: 2199.0, badge: "-18%" }
  ],
  sabado: [
    { id: 16, nombre: "Milanesa Pollo", precio: 5499.0, antes: 6199.0, badge: "Oferta" },
    { id: 17, nombre: "Gaseosa 2.25L", precio: 2199.0, antes: 2599.0, badge: "-15%" },
    { id: 18, nombre: "Pan Lactal", precio: 1499.0, antes: 1799.0, badge: "-17%" }
  ],
  domingo: [
    { id: 19, nombre: "Helado 1kg", precio: 5499.0, antes: 6299.0, badge: "-13%" },
    { id: 20, nombre: "Vino Tinto", precio: 3999.0, antes: 4599.0, badge: "Precio" },
    { id: 21, nombre: "Fiambres Selección", precio: 4999.0, antes: 5699.0, badge: "-12%" }
  ]
};

function normalizarDia(dia) {
  return (dia || '').toLowerCase();
}

function diaHoy() {
  const dias = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
  return dias[new Date().getDay()];
}

async function getPorDia(dia) {
  const d = normalizarDia(dia);
  return data[d] || [];
}

async function getHoy() {
  return getPorDia(diaHoy());
}
async function agregar(dia, item) {
  const d = normalizarDia(dia);
  if (!data[d]) data[d] = [];
  const nextId = Math.max(0, ...Object.values(data).flat().map(x => x.id)) + 1;
  const nuevo = { id: nextId, nombre: '', precio: 0, antes: null, badge: '', ...item };
  data[d].push(nuevo);
  return nuevo;
}

export const ofertasService = { getPorDia, getHoy, diaHoy, agregar };
