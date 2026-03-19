import { getSession } from "../user/loginView.js";
import { outSession } from "../user/loginView.js";
import { createCommentsView } from "../render/commentsView.js";

export function initSession(){
    const showUserName = document.getElementById('username')
    const btnExit = document.getElementById("out-user");
    const user = getSession();

    if(user){
        showUserName.style.display = 'block';
        showUserName.textContent = user.username;
        btnExit.style.display = "block"
    } else{
        showUserName.style.display = 'none';
        btnExit.style.display = "none";
    }

    btnExit.addEventListener("click", ()=> {
        outSession();
        showUserName.style.display = "none";
        btnExit.style.display = "none";
        createCommentsView("home");
    });


}

