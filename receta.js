const receta = ["Base 1", "Aditivo 1", "Aditivo 2", "*CALENTAR Y MEZCLAR",
    "Aditivo 3", "*MEZCLAR", "Agua", "Aditivo 4", "*MEZCLAR", "Aditivo 5",
    "*MEZCLAR Y LLEVAR MUESTRA AL LABORATORIO", "Aditivo 6", "Agua", "*MEZCLAR",
    "Aditivo 7", "*CALENTAR Y MEZCLAR", "Aditivo 8", "Agua", "*MEZCLAR",
    "*CALENTAR", "Aditivo 9"];

const num = '<td><input type="number"></td>';
const txt = '<td><input></td>';

for (const item of receta) {
    let fila;
    if (item.startsWith("*")) {
        fila = '<th colspan="8">' + item.slice(1) + '</th>';
    } else {
        fila = txt + '<td>' + item + '</td>' + num + txt + num + num
             + '<td><input type="number" class="carga"></td>' + num;
    }
    document.getElementById("receta").innerHTML += '<tr>' + fila + '</tr>';
}

for (const ensayo of ["Aspecto", "Color", "Consistencia", "Espectro infrarrojo", "Punto de goteo"]) {
    document.getElementById("laboratorio").innerHTML +=
        '<tr><td>' + ensayo + '</td>' + txt + txt + txt + txt + '</tr>';
}