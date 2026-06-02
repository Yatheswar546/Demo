const username = localStorage.getItem("loggedInUser");

if (!username) {
    window.location.href = 'index.html';
}

document.getElementById("welcomeMessage").innerText = `Hello ${username}`;

function logout() {

    localStorage.removeItem("loggedInUser");
    window.location.href = 'index.html';

}