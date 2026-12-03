const TOKEN_KEY = "token";

async function login(username, password){
    const response = await fetch(`${baseApiUrl}/auth/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    });
    if(!response.ok){
        throw new Error("Forkert brugernavn eller kodeord")
    }
    const data = await response.json();
    saveToken(data.accessToken);
    updateUi();
}

function logout() {
    removeToken();
    updateUi();
    location.hash = "#home";
}

function updateUi(){
    document.body.classList.toggle("logged-in", getToken() !== null);
}

function saveToken(token){
    localStorage.setItem(TOKEN_KEY, token);
}

function getToken(){
   return localStorage.getItem(TOKEN_KEY);
}

function removeToken(){
    localStorage.removeItem(TOKEN_KEY);
}