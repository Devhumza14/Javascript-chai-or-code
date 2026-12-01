const randomColor = function (){
let color  = "#"
let hex = "0123456789ABCDEF"

for (let i = 0; i < 6 ; i++){
    color += hex[Math.floor(Math.random() * 16 )]
    
}
    return color;
    
}

let interval ;

console.log(randomColor())

document.querySelector("#start").addEventListener("click",function(){

    if(!interval){
    interval =  setInterval(()=>{


     document.body.style.backgroundColor = randomColor();
     console.log(`Active Hex is ${randomColor()}`)
    },1000)

    

    }
   
})

document.querySelector("#stop").addEventListener("click",function(){
    clearInterval(interval)
    interval = null
})
