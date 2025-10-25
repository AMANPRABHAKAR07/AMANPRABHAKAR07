function getcolor(){
    let red=Math.floor(Math.random()*255);
     let green=Math.floor(Math.random()*255);
      let blue=Math.floor(Math.random()*255);
       
      let color=`rgb(${red},${green},${blue})`;
      return color;
}
let btns=document.querySelector("button");
btns.addEventListener("click",function(){
    let h5=document.querySelector("h5");
    let randomcolor=getcolor();
    h5.innerText=randomcolor;
    h5.style.color=randomcolor;
    let div=document.querySelector("div");
    div.style.backgroundColor=randomcolor;
    
});
