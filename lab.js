function hashPassword(password) {
    return btoa(password); // simulation
}

let password = "mypassword";
let hashedPassword = hashPassword(password);

console.log(hashedPassword);