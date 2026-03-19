const USERS_KEY = "users";

export function readUser(){
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
}

export function saveUser(users){
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function checkUser(username){
    const users = readUser();
    return users.some(u => u.username === username);
}