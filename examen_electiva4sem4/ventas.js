const readline = require('readline');


const IVA_RATE = 0.19;

function esNumeroPositivo(valor) {
  const n = Number(valor);
  return !Number.isNaN(n) && n > 0;
}

function formatoMoneda(n) {
  return n.toFixed(2);
}


function calcularTotales(productos) {
  let subtotal = 0;
  const detalles = productos.map(p => {
    const parcial = p.precio * p.cantidad;
    subtotal += parcial;
    return Object.assign({}, p, { parcial });
  });
  const iva = subtotal * IVA_RATE;
  const total = subtotal + iva;
  return { detalles, subtotal, iva, total };
}

function ejecutarModoTest() {
  const raw = process.env.VENTAS_TEST_DATA;
  let productos;
  try {
    productos = JSON.parse(raw);
    if (!Array.isArray(productos) || productos.length === 0) {
      console.error('La variable VENTAS_TEST_DATA debe ser un JSON con un arreglo de productos.');
      process.exit(1);
    }
  } catch (err) {
    console.error('Error al parsear VENTAS_TEST_DATA:', err.message);
    process.exit(1);
  }

  
  for (let i = 0; i < productos.length; i++) {
    const p = productos[i];
    if (!esNumeroPositivo(p.precio) || !esNumeroPositivo(p.cantidad)) {
      console.error(`Producto ${i + 1}: precio y cantidad deben ser números positivos.`);
      process.exit(1);
    }
    
    p.precio = Number(p.precio);
    p.cantidad = Number(p.cantidad);
  }

  const resultados = calcularTotales(productos);
  mostrarResultados(resultados);
}

function mostrarResultados({ detalles, subtotal, iva, total }) {
  console.log('\nDetalle de productos:');
  detalles.forEach((d, i) => {
    console.log(
      `  Producto ${i + 1}: precio = ${formatoMoneda(d.precio)}, cantidad = ${d.cantidad}, total parcial = ${formatoMoneda(d.parcial)}`
    );
  });
  console.log(`\nSubtotal: ${formatoMoneda(subtotal)}`);
  console.log(`IVA (${IVA_RATE * 100}%): ${formatoMoneda(iva)}`);
  console.log(`Total a pagar: ${formatoMoneda(total)}\n`);
}

function ejecutarModoInteractivo() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const productos = [];

  function preguntarPrecioCantidad() {
    rl.question('Ingrese el precio del producto (o "fin" para terminar): ', precioInput => {
      if (precioInput.trim().toLowerCase() === 'fin') {
        if (productos.length === 0) {
          console.log('No se ingresaron productos. Saliendo.');
          rl.close();
          return;
        }
        const resultados = calcularTotales(productos);
        mostrarResultados(resultados);
        rl.close();
        return;
      }

      if (!esNumeroPositivo(precioInput)) {
        console.log('Valor inválido. El precio debe ser un número positivo. Intente de nuevo.');
        preguntarPrecioCantidad();
        return;
      }

      rl.question('Ingrese la cantidad de unidades: ', cantidadInput => {
        if (!esNumeroPositivo(cantidadInput)) {
          console.log('Valor inválido. La cantidad debe ser un número positivo. Intente de nuevo.');
          preguntarPrecioCantidad();
          return;
        }

        const precio = Number(precioInput);
        const cantidad = Number(cantidadInput);
        productos.push({ precio, cantidad });
        console.log('Producto agregado.');
        preguntarPrecioCantidad();
      });
    });
  }

  console.log('Registro de ventas - modo interactivo');
  console.log('Para terminar el ingreso de productos escribe: fin');
  preguntarPrecioCantidad();
}


if (process.env.VENTAS_TEST_DATA) {
  ejecutarModoTest();
} else {
  ejecutarModoInteractivo();
}
