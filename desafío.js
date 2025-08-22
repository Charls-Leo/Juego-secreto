let listaGenerica = [];
let lenguajesDeProgramacion = ["JavaScript", "C", "C++", "Kotlin", "Python"];

lenguajesDeProgramacion.push("Java", "Ruby", "GoLang");

function mostrarListaLenguajes() {
    console.log("Lista normal:");
    console.log(lenguajesDeProgramacion);
}

// mostrar lista en orden inverso
function mostrarListaInversa() {
    console.log("Lista inversa:");
    console.log(lenguajesDeProgramacion.slice().reverse());
}

mostrarListaLenguajes();
mostrarListaInversa();

