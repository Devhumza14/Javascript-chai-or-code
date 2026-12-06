const user = {
    username: "Humza",
    "LOGIN COUNT": 8,
    loggedIn: true ,
    getUserDetials: function(){
        // console.log("here are your details from database")
        console.log(`you user name is ${this.username}`);
        
    }

}  // it is all literal object yes it is literlly a object 

// console.log(user.getUserDetials())

function userDetial(name , password, isLoggedIn) {
    this.name = name
    this.password = password
    this.isLoggedIn = isLoggedIn
    // return this there is no need to use return when we use new consutrctor function 
    this.greeting = function(){
        console.log(`Welcome ${this.name}`)
    }
}

const user1 = new userDetial("Humza","123",true)
const user2 = new userDetial("Shah","321",false)
// console.log(user2)
// console.log(user1.greeting())

// console.log(user1.constructor)

// step 1 new object created ==> call constructor function create due to new key work ==>  then the argument inject inside due to this keyword ==> then we got this 

function Car(company,make,model){
    this.company = company
    this.make = make
    this.model = model

}

const car1 = new Car("Honda","1992","black")
const car2=  new Car("Suzuki","1223","red")

console.log(car1)
console.log(car2)

console.log(car1 instanceof Car)
console.log(car2 instanceof Car)
// console.log(car1.constructor)
