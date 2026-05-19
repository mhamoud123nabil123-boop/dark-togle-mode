let body=document.querySelector("body")
let container=document.querySelector(".container")
let circle=document.querySelector(".circle")
if (localStorage.getItem("mode") === "black") {
    body.classList.add("black")
    circle.classList.add("black")
    circle.classList.add("right")
}

container.addEventListener("click",()=>{
    body.classList.toggle("black")
    circle.classList.toggle("black")
    circle.classList.toggle("right")
    if (document.body.classList.contains("black") &&circle.classList.contains("black") && circle.classList.contains("right")) {
        localStorage.setItem("mode","black")
    }
    else{
        localStorage.clear()
    }
})


