let forU = document.querySelector(".for-you-btn")
let following = document.querySelector(".following-btn")
let underline = document.querySelector(".uline")

following.addEventListener("click",()=>{
    underline.classList.replace('translate-x-[94px]','translate-x-[350px]')
    underline.classList.replace('w-[70px]','w-[80px]')
})
forU.addEventListener("click",()=>{
    underline.classList.replace('translate-x-[350px]','translate-x-[94px]')
    underline.classList.replace('w-[80px]','w-[70px]')
})

