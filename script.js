

let main=document.querySelector("main")
let btn=document.querySelector("button")

let arr = [
  "I am capable",
  "I believe in myself",
  "Success is coming",
  "I attract positive energy",
  "I am growing every day",
  "My dreams are valid",
  "I deserve success",
  "I am confident and strong",
  "Opportunities find me",
  "I am becoming better",
  "Hard work pays off",
  "I trust the process",
  "I am focused and calm",
  "My future is bright",
  "I create my own luck"
];




btn.addEventListener("click",function(){


    let h1=document.createElement("h1")

    let a= Math.floor(Math.random()*arr.length)
     h1.innerHTML=arr[a]
    let x=Math.random()*100
    let y= Math.random()*100
    let s= Math.random()*3

    h1.style.position="absolute"
    h1.style.left=y+"%"
    h1.style.top=x+"%"
     h1.style.scale=s
    h1.style.color="white"

    main.appendChild(h1)

     

})