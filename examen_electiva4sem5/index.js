#!/usr/bin/env node
// Pequeña interfaz CLI para demostrar el módulo de inventario.
const readline = require('readline');
const inv = require('./inventory');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function question(q) { return new Promise(res => rl.question(q, ans => res(ans))); }

async function main(){
  console.log('Gestor de Inventario (demo)');
  while(true){
    console.log('\nOpciones: 1)Agregar 2)Actualizar stock 3)Listar 4)Salir');
    const opt = (await question('> ')).trim();
    if(opt === '1'){
      const code = (await question('Código: ')).trim();
      const name = (await question('Nombre: ')).trim();
      const price = Number((await question('Precio: ')).trim());
      const stock = Number((await question('Stock (entero): ')).trim());
      const res = inv.addProduct({code,name,price,stock});
      console.log(res.ok ? 'Producto agregado:' : 'Error:', res.ok? res.product : res.error);
    } else if(opt === '2'){
      const code = (await question('Código del producto: ')).trim();
      const stock = Number((await question('Nuevo stock (entero): ')).trim());
      const res = inv.updateStock(code, stock);
      console.log(res.ok ? 'Stock actualizado:' : 'Error:', res.ok? res.product : res.error);
    } else if(opt === '3'){
      const list = inv.listProducts();
      if(list.length === 0) console.log('No hay productos.');
      else list.forEach(p => console.log(`${p.code} - ${p.name} - $${p.price} - stock:${p.stock} - ${p.status}`));
    } else if(opt === '4'){
      break;
    } else {
      console.log('Opción inválida');
    }
  }
  rl.close();
}

if (require.main === module) main();
