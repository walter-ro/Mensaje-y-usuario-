import { initLogin } from "../user/loginView.js";
import { initComments } from "./commentsLogic.js";
import { initJoin } from "../user/joinView.js";

const login = document.getElementById("login-in");
const btnJoin = document.getElementById("join");
const appMain = document.getElementById("app");
const home = document.querySelector("a[data-view='inicio']");
const comments = document.querySelector("a[data-view='comments']");

login.addEventListener("click", ()=> createCommentsView('login'));
btnJoin.addEventListener("click", ()=> createCommentsView('join'));
home.addEventListener("click", ()=> createCommentsView('home'));
comments.addEventListener("click", ()=> createCommentsView('comments'));

export function createCommentsView(view){
    if (view === "home"){
        appMain.innerHTML = `
            <h2>Home</h2>
            <br/>
            <div>
                <p>Bienvenido al club de camisetas mojadas donde todo amante de las camisetas 
                mojadas es bienvenido y tu comentarios siempre son bien recividos!!</p>
            </div>
        `
    }

    if(view === "comments"){
        appMain.innerHTML = `
            <h2>Comments</h2>
            <form id="comment-form">
                <input type="text" id="input-comment" placeholder="Write a comment..." required>
                <button type="submit">Send</button>
            </form>

            <div id="comments-us"></div>

            <template id="temp-container">
                <div>
                    <p class="comment-text"></p>
                    <button data-action="delete" data-id="">Delete</button>
                    <button data-action="edit" data-id="usuario-">Edit</button>
                </div>
            </template>
        `;
        initComments()
    }

    if(view === "login"){
        appMain.innerHTML = `
            <h2>Login in</h2>
            <br/>
            <form id="login-form">
                <input type="text" placeholder="Username" required />
                <input type="password" placeholder="Password" required />
                <button type="submit">Enter</button>
            </form>
        `;
        initLogin()
    }

    if (view === "join"){
        appMain.innerHTML = `
            <h2>Join</h2>
            <br/>
            <form id="join-form">
                <input type="text" id="name" placeholder="Name:John" minlength="3" required />
                <input type="text" id="user-name" placeholder="UserName:BigBag" lengthmin="3" required />
                <input type="number" id="age" placeholder="Age" min="12" max="99" required/>
                <input type="email" id="email1" placeholder="usuario@usuario.com" required/>
                <input type="email" id="email2" placeholder="usuario@usuario.com" required/>
                <input type="password" id="password1" placeholder="Password" required />
                <input type="password" id="password2" placeholder="Password" required />
                <button type="submit">Enter</button>
            </form>
        `;
        initJoin()
    }
}

createCommentsView('home');