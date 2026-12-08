// function setUsername(username){
//     this.username = username
//     // console.log("called")
// }

// function createUser(username,email,password){
//     setUsername.call(this,username)
//     this.email = email
//     this.password = password
// }

// const user  = new createUser("Humza","smhumza@gmail.com",123)
// console.log(user)


function setUsername(username){
    this.username = username
    console.log("hello")

}

function createUser(username,email,password){
    setUsername.call(this, username)
    this.email = email
    this.password = password
}
// new create the blank object and store the this inside it and auto return it while if we dont use new there is no object created and this point to window or global context in case of node or browser so we get undefined 
const user1 = new createUser("Humza","smhumza@gmail",234)
console.log(user1);
