class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username is ${this.username}`)
    }

    static createID(){
        return `123`
    }
}

const Humza = new User("hello")

Humza.logMe()

console.log(Humza.createID())

