const imgcontainer = document.querySelector(".img_container")
const btn = document.querySelector(".btn")

btn.addEventListener("click",()=>{
updateImg()
})

function updateImg(){
    for(let i=1;i<=9;i++)
    {
        const newimg = document.createElement("img")
        newimg.src = `https://picsum.photos/300?random=${Math.floor(Math.random()*10000)}`
        imgcontainer.appendChild(newimg)
    }
}