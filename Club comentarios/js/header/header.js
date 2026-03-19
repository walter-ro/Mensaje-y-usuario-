const btnInicio = document.getElementById("btn-inicio");
const inicioMenu = document.getElementById("inicio-menu");

btnInicio.addEventListener("click", (e) => {
    e.stopPropagation();
    inicioMenu.classList.toggle("hidden");
})

document.addEventListener("click", ()=> {
    inicioMenu.classList.add("hidden");
})