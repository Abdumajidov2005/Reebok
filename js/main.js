const changeMode = document.querySelector(".changeMode");
const body = document.querySelector("body")
const solid = document.querySelector(".solid");
const modal = document.querySelector(".modal")
const modalcha = document.querySelector(".modalcha")
const chiqish = document.querySelector(".chiqish");


changeMode.addEventListener("click", ()=>{
    body.classList.toggle("dark");
});


solid.addEventListener("click", ()=>{
    modal.classList.add("active");
   
});

chiqish.addEventListener("click", ()=>{
   modal.classList.remove("active");

})