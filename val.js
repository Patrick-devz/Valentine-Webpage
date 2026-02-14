const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn"); 

yesBtn.addEventListener("click", () =>{
    window.location.href = "val2.html";
});

noBtn.addEventListener("click", () => {
    noBtn.style.opacity = 0;
});
