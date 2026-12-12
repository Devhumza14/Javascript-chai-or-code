// class User {
//     constructor(username,password,email){
//         this.username = username;
//         this.password = password;
//         this.email = email;
//     }
//         EncryptPassword(){
//             return `${this.password} abc`
//         }

//         capitalkaro(){
//             return `${this.username.toUpperCase()}` 
//         }
//     }

// const chai  = new User(123,123,123)
// console.log(chai.EncryptPassword())

// const chai2 = new User("Humza",123,123)

// console.log(chai2.capitalkaro())

// behind the scene 

function User(username,password,email){
     this.username = username;
        this.password = password;
        this.email = email;
    }

User.prototype.EncryptPassword = function(){
    return `${this.password} abc`
}


const tea  = new User("tea",123,"tea@gmail.com")
console.log(tea.EncryptPassword())
