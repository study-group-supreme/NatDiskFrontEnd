function renderLoginPage() {
    document.getElementById("app").innerHTML = `
    <h1>Admin login</h1>
    <form id="login-form">
        <label for="username">Brugernavn</label>
        <input id="username" required>
        
        <label for="password">Kodeord</label>
        <input id="password" type="password" required>
        
        <button type="submit">Log ind</button>
        <p id="login-error" hidden></p>
    </form>
    `;

    const form = document.getElementById("login-form");
    const errorText = document.getElementById("login-error")

    form.addEventListener("submit", async (event) =>{
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        try{
            await login(username, password);
            location.hash = "#home";
        } catch (error) {
            errorText.textContent = error.message;
            errorText.hidden = false;
        }
    });
}