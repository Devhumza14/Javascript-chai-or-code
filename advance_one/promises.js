// const promiseOne = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         console.log("Hello g i am Promise")
//         resolve()
//     }, 1000);
// })

// promiseOne.then(()=>{
//     console.log("Promise Consumed")
// })


// new  Promise((resolve, reject)=>{
//     console.log("ASYNC 2")
//     resolve()
// }).then(()=>{
//     console.log("Async 2 resolved")
// })

// const promiseThree = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         resolve({"username":"Humza", "Email":"smhumza@example.com"})
//     },1000)
    

// })

// promiseThree.then((data)=>{
//     console.log(data)

// })

// const promiseFour = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let error = true
//         if(!error){
//             resolve({username:"Humza Naqvi"})
//         } else{
//             reject("ERROR something went wrong")
//         }
//     },1000)

// })

// promiseFour.then((user)=>{
//     return user.username
// }).then((username)=>{
//     console.log(username)
// }).catch((error)=>{
//     console.log(error)
// }).finally(()=> console.log("The promise is either resolved or reject"))



// const promiseFIve =  new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let error = false
//         if(!error){
//             resolve({username : "Shah G handle it async await"})
//         } else{
//             reject("Error something went wrong baby")
//         }
//     },1000)

// }).then((user)=>{
//     return {username} = user

// }).then((username)=>{
//     console.log(username)
// }).catch((error)=>{
//     console.log(error)

// })


// const promiseFive = new Promise((resolve, reject)=>{
//       setTimeout(()=>{
//         let error = true
//         if(!error){
//             resolve({username : "Shah G handle it async await"})
//         } else{
//             reject("Error something went wrong baby")
//         }
//     },1000)

// })

// async function consumePromiseFive() {
//     try {
//         const response =  await promiseFive
//         console.log(response)
        
//     } catch (error) {
//         console.log(error)
//     }
// }

// consumePromiseFive()

// async function getmygithub(){
//     try {
//         const response = await fetch('https://api.github.com/users/Devhumza14')
//     const data  = await response.json()
//     console.log(data)
//     } catch (error) {
//         console.log("error" , error)
        
        
//     }
    
// }

// getmygithub()

const response = fetch('https://api.github.com/users/Devhumza14')

response.then((detail)=>{
    return detail.json()
    
}).then((data)=>{
    console.log(data)

}).catch((error)=>{
    console.log("error has occured",error)
}).finally(()=>{
    console.log("get it")
})


