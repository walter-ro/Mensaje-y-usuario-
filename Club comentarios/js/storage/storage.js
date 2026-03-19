const STORAGE_KEY = "informacion";

export function getComments(){
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveComment(comment){
    const comments = getComments();
    comments.push(comment)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

//Delete and edit
export function deleteComment(id){
    const comments = getComments().filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

export function editComment(id, nuevoTexto){
    const comments = getComments().map(c =>
        c.id === id ? { ...c, texto: nuevoTexto } : c
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}