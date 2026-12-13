// const descriptor = Object.getOwnPropertyDescriptor(Math, "PI")
// console.log(descriptor)


// console.log(Math.PI)

// const myNewObject = Object.create(null)


const chai = {
    name : "Chai",
    price : "150",
    isAvaible : true,
    orderChai: function(){
        console.log("chai nhi bane")
    }
}

// console.log(chai)

const descriptor = Object.getOwnPropertyDescriptor(chai, "name")
// console.log(descriptor)

Object.defineProperty(chai,"name",{
    writable: false,
   enumerable: false,
   configurable: false
})

// console.log(Object.getOwnPropertyDescriptor(chai , "name"))

for (let [key,value] of Object.entries(chai)) {
    if(typeof value !== "function"){
        console.log(`${key} : ${value}`)

    }

    
}