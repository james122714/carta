const randombtn=document.querySelector("#ramdom-btn");
function mover(btn) {
    btn.style.fontWeight="bolder";
    btn.style.position="absolute";
    btn.style.top=Math.floor(Math.random()*90+5)+"%";
    btn.style.left=Math.floor(Math.random()*90+5)+"%";    
}
randombtn.addEventListener("mouseenter",function (e) {
    mover(e.target);
    
})