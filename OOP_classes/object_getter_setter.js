const User = {
    _username:"Humza",
    _password: "abc",

    get username(){
        return this._username.toUpperCase()
    },

    set username(value){
        this._username = value
    }


}

const tea = Object.create(User)

// console.log(User.username)

console.log(tea.username)
