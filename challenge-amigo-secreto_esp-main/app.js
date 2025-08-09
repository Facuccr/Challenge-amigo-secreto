let amigos = [];

// agrega un amigo a la lista
function agregarAmigo() {
  const nombre = document.getElementById("amigo").value.trim();
  if (nombre === "") {
    alert("El nombre no puede estar vacio");
    return;
  }
  if (amigos.includes(nombre)) {
    alert("Ese nombre ya fue agregado");
    return;
  }
  amigos.push(nombre);
  document.getElementById("amigo").value = "";
  mostrarAmigos();
}

// Muestra la lista de amigos en pantalla
function mostrarAmigos() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    let li = document.createElement("li");
    li.innerText = amigos[i];
    lista.appendChild(li);
  }
}

// Sortea un solo amigo secreto y lo muestra
function sortearAmigo() {
  if (amigos.length < 1) {
    alert("Agrega al menos un amigo para sortear.");
    return;
  }
  let indice = Math.floor(Math.random() * amigos.length);
  let nombreSorteado = amigos[indice];
  mostrarSorteo(nombreSorteado);
}

// Muestra el resultado del sorteo
function mostrarSorteo(nombre) {
  const lista = document.getElementById("resultado");
  lista.innerHTML = "";
  let li = document.createElement("li");
  li.innerText = "El amigo secreto sorteado es: " + nombre;
  lista.appendChild(li);
}
