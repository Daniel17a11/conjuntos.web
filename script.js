// Genera los conjuntos dinámicamente
function generarConjuntos() {
  let num = document.getElementById("numConjuntos").value;
  let div = document.getElementById("conjuntos");
  div.innerHTML = "";

  for (let i = 0; i < num; i++) {
    let letra = String.fromCharCode(65 + i);
    div.innerHTML += `
      <label for="conjunto${letra}">Conjunto ${letra}:</label>
      <input type="text" id="conjunto${letra}" placeholder="Ejemplo: 1,2">
    `;
  }

  actualizarSelectores(num);
}

// Actualiza los selectores de conjuntos a operar
function actualizarSelectores(num) {
  let select1 = document.getElementById("conjunto1");
  let select2 = document.getElementById("conjunto2");
  select1.innerHTML = "";
  select2.innerHTML = "";

  for (let i = 0; i < num; i++) {
    let letra = String.fromCharCode(65 + i);
    select1.innerHTML += `<option value="${letra}">${letra}</option>`;
    select2.innerHTML += `<option value="${letra}">${letra}</option>`;
  }
}

// Convierte input en conjunto validando universo
function obtenerConjunto(letra) {
  let universo = document.getElementById("universo").value.split(",").map(x => x.trim());
  let valores = document.getElementById("conjunto" + letra).value.split(",").map(x => x.trim());
  if (!valores.every(x => universo.includes(x))) {
    alert(`⚠️ El conjunto ${letra} contiene elementos fuera del Universo`);
    return [];
  }
  return [...new Set(valores)];
}

// Obtiene los conjuntos seleccionados
function conjuntosSeleccionados() {
  let letra1 = document.getElementById("conjunto1").value;
  let letra2 = document.getElementById("conjunto2").value;
  return [obtenerConjunto(letra1), obtenerConjunto(letra2), letra1, letra2];
}

// Muestra resultado
function mostrarResultado(resultado) {
  document.getElementById("resultado").innerText = resultado;
}

// Operaciones
function union() {
  let [A, B, n1, n2] = conjuntosSeleccionados();
  mostrarResultado(`Unión (${n1} ∪ ${n2}): { ${[...new Set([...A,...B])].join(", ")} }`);
}

function interseccion() {
  let [A, B, n1, n2] = conjuntosSeleccionados();
  let resultado = A.filter(x => B.includes(x));
  mostrarResultado(`Intersección (${n1} ∩ ${n2}): { ${resultado.join(", ")} }`);
}

function diferencia() {
  let [A, B, n1, n2] = conjuntosSeleccionados();
  let resultado = A.filter(x => !B.includes(x));
  mostrarResultado(`Diferencia (${n1} − ${n2}): { ${resultado.join(", ")} }`);
}

function diferenciaSimetrica() {
  let [A, B, n1, n2] = conjuntosSeleccionados();
  let resultado = [...A.filter(x => !B.includes(x)), ...B.filter(x => !A.includes(x))];
  mostrarResultado(`Diferencia Simétrica (${n1} ⊕ ${n2}): { ${resultado.join(", ")} }`);
}

function complemento() {
  let universo = document.getElementById("universo").value.split(",").map(x => x.trim());
  let letra = document.getElementById("conjunto1").value;
  let C = obtenerConjunto(letra);
  mostrarResultado(`Complemento (${letra}ᶜ): { ${universo.filter(x => !C.includes(x)).join(", ")} }`);
}

function productoEscalar() {
  let [A, B, n1, n2] = conjuntosSeleccionados();
  let resultado = [];
  A.forEach(a => B.forEach(b => resultado.push(`(${a}, ${b})`)));
  mostrarResultado(`Producto Cartesiano (${n1} × ${n2}): { ${resultado.join(", ")} }`);
}

// Inicializa
window.onload = generarConjuntos;
