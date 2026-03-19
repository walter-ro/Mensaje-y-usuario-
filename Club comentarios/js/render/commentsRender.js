import { getComments, deleteComment, editComment } from "../storage/storage.js";
import { getSession } from "../user/loginView.js";

export function appendComment(){
    const template = document.getElementById("temp-container")
    const commentsUs = document.getElementById("comments-us");
    commentsUs.innerHTML = "";

    const session = getSession()

    getComments().forEach(c => {
        const clone = template.content.cloneNode(true);
        const div = clone.querySelector("div")

        clone.querySelector(".comment-text").textContent = `${c.username}: ${c.texto} (${c.tiempo})`;

        const btnDelete = clone.querySelector("[data-action='delete']");
        const btnEdit = clone.querySelector("[data-action='edit']");

        btnDelete.dataset.id = c.id;
        btnEdit.dataset.id = c.id;

        if(!session || session.id !== c.userId){
            btnDelete.style.display = "none";
            btnEdit.style.display = "none";
        }

        btnDelete.addEventListener("click", ()=>{
            deleteComment(c.id);
            appendComment();
        });

        btnEdit.addEventListener("click", () => {
            const nuevoTexto = prompt("Edita tu comentario: ", c.texto);
            if(nuevoTexto && nuevoTexto.trim()){
                editComment(c.id, nuevoTexto.trim());
                appendComment();
            }
        })

        commentsUs.append(clone)
    });
}