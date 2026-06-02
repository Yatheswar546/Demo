function registerUser() {

    const username = document.getElementById("username").value;
    console.log(username);

    const email = document.getElementById("email").value;
    console.log(email);

    const password = document.getElementById("password").value;
    console.log(password);

    if(username ===  "" || email === "" || password === "") {
        alert("Please fill all the fields");
        return;
    }

    // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%&*!]).{8,}$/;
    
    // if(passwordRegex.test(password)) {
    //     alert("Valid Password");
    // }
    // else {
    //     alert("Password doesn't match the standards")
    // }

    const user = {
        username, 
        email,
        password
    };

    console.log(user);
    console.log(typeof(user));

    // const newUser = JSON.stringify(user);
    // console.log(newUser);
    // console.log(typeof(newUser));

    localStorage.setItem("user", JSON.stringify(user));

    // JSON.stringify : objects  --> strings
    // JSON.parse  : strings --> objects

    alert("Registration Successful");

    window.location.href = './login.html';

}












