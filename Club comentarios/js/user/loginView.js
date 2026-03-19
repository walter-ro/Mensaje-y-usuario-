import { readUser } from "./users.js";
import { createCommentsView } from "../render/commentsView.js";
import { initSession } from "../auth/auth.js";

export function initLogin(){
    const form = document.getElementById("login-form");
    const users = readUser();
    let intentos = 3;

    form.addEventListener("submit", (e)=>{
        e.preventDefault();

        const username = form.querySelector("input[type='text']").value;
        const password = form.querySelector("input[type='password']").value;

        const userFound = users.find(u => u.username === username);

        if(!userFound){
            alert("Usuario no existe")
        }

        if(userFound.password1 !== password){
            intentos--;

            if(intentos === 0){
                alert("Usuario Bloqueado");
                intentos = 3;
                return;
            }

            alert(`Incorrecto, Tienes ${intentos} intentos`);
            return;
        }

        saveSession(userFound);
        initSession();
        createCommentsView("home");
    })
};

export function saveSession(user){
    sessionStorage.setItem("session", JSON.stringify(user))
}

export function getSession(){
    const data = sessionStorage.getItem("session");
    return data ? JSON.parse(data) : null;
}

export function outSession(){
    sessionStorage.removeItem("session");
}