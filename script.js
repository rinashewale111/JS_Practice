
let grow=0
let btn= document.querySelector("button")
let h2=document.querySelector("h2")
let inner=document.querySelector(".inner")


btn.addEventListener("click",function(){

   let intv= setInterval(function(){
        grow++
        h2.innerHTML=grow+"%"
        inner.style.width=grow+"%"
        btn.style.pointerEvents="none"
    },30)

    setTimeout(function(){
        clearInterval(intv)
        btn.innerHTML="downloaded"
        
    },3000)
})