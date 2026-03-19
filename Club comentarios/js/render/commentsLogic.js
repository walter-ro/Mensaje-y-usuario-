import { appendComment } from "./commentsRender.js";
import { saveComment } from "../storage/storage.js";
import { getSession } from "../user/loginView.js";

export function initComments(){
    const form = document.getElementById("comment-form");
    const input = document.getElementById("input-comment");

    appendComment()


    form.addEventListener("submit", (e)=>{
        e.preventDefault();

        const texto = input.value.trim();
        if(!texto) return;

        const session = getSession()

        if(!session){
            alert("Debes iniciar sesion para comentar")
            return;
        }

        const comentario = {
            id: crypto.randomUUID(),
            texto,
            tiempo: new Date().toLocaleString(),
            userId: session.id,
            username: session.username
        }

        saveComment(comentario);
        appendComment();

        input.value = "";
    })
}