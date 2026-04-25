const light=document.querySelector(".light")
const dark=document.querySelector(".btndark")

dark.addEventListener("click", ()=>{
    document.body.classList.add("dark")
})

light.addEventListener("click", ()=>{
    document.body.classList.remove("dark")
})

const h1=document.querySelector(".a")
const style1=document.querySelector(".style")

style1.addEventListener("click",()=>{
    h1.classList.toggle("katta")
})

