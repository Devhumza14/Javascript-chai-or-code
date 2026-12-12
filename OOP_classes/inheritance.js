class User{
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`Username is ${this.username}`)
    }
}

class teacher extends User{
    constructor(username,email){
        super(username)
        this.email = email
        
    }

    showDetails(){
        return `username of teacher is ${this.username} and email is ${this.email}`
    }
}

const teacher1 =  new teacher("athar","athar@gmail.com")
console.log(teacher1.showDetails())

teacher1.logMe()