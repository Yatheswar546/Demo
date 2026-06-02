function loginUser() {  

    // Collect data from form
    const email = document.getElementById("email").value;
    console.log(email);

    const password = document.getElementById("password").value;
    console.log(password);

    // Collect data from localStroage in object format
    const storedUser = JSON.parse(localStorage.getItem("user"));
    console.log(storedUser)
    console.log(typeof(storedUser));

    // Check for credentials
    if(!storedUser) {
        alert("No user found. Please register first");
    }

    if(email === storedUser.email && password === storedUser.password) {

        // Create a new key "loggedInUser"
        localStorage.setItem("loggedInUser", storedUser.username)

        alert("Login Successful");

        window.location.href = './welcome.html'

    }
    else {

        alert("User not Found. Please register !!!");
    
        window.location.href = './register.html'
    }


}