const db = supabase.createClient(
    "https://pyqpkuxjkhduvmqanmol.supabase.co",
    "sb_publishable_5ZFhj5_Bhl2zPZ_08TRnGg_DmWz3uYF"
);

function calcularTotal() {
    let total = 0;
    const casilleros = document.querySelectorAll(".carga");
    for (let i = 0; i < casilleros.length; i++) {
        total += Number(casilleros[i].value);
    }
    document.getElementById("total").textContent = "Total cargado: " + total + " kg";
}

async function guardar() {
    const casilleros = document.querySelectorAll("input");
    let datos = [];
    for (let i = 0; i < casilleros.length; i++) {
        datos.push(casilleros[i].value);
    }

    const { error } = await db.from("ordenes").insert({ datos: datos });
    if (error) alert("Error: " + error.message);
    else alert("Orden guardada");
}

async function recuperar() {
    const { data, error } = await db.from("ordenes")
        .select("datos")
        .order("id", { ascending: false })
        .limit(1);

    if (error) { alert("Error: " + error.message); return; }
    if (data.length === 0) return;

    const casilleros = document.querySelectorAll("input");
    for (let i = 0; i < casilleros.length; i++) {
        casilleros[i].value = data[0].datos[i] || "";   // esta es la que cambió
    }
}
recuperar();