import { readUser, checkUser, saveUser } from "./users.js";
import { createCommentsView } from "../render/commentsView.js";

export function initJoin() {
    const form = document.getElementById("join-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const username = document.getElementById("user-name").value;
        const age = Number(document.getElementById("age").value);
        const email1 = document.getElementById("email1").value;
        const email2 = document.getElementById("email2").value;
        const password1 = document.getElementById("password1").value;
        const password2 = document.getElementById("password2").value;
        
        //Validaciones

        if(name === username){
            alert("El nombre y el nombre de usuario no pueden coincidir");
            return
        }

        if(!email1.includes("@")){
            alert("Asegurece de ingresar @susitioweb.com");
            return;
        }

        if (email1 !== email2){
            alert("El email no coincide")
            return;
        }

        if(password1 !== password2){
            alert("El Password no coincide");
            return;
        }

        if(checkUser(username)){
            alert("El usuario ya existe");
            return;
        }

        const newUser = {
            id: crypto.randomUUID(),
            name,
            username,
            age,
            email1: email1,
            password1: password1,
        };

        const usuarios = readUser();
        usuarios.push(newUser);
        saveUser(usuarios);

        alert("Usuario registrado correctamente");
        createCommentsView("home")
    });
}