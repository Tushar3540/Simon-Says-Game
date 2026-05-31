let level=0;
let userSeq=[];
let gameSeq=[];
let btns=["box1","box2","box3","box4"];
let started=false;
let h3=document.querySelector("h3");
document.addEventListener("keyup",function(){
    if(!started){
        started=true;
        console.log("Started");
        levelUp();
    }
})
let highScore=0;
function levelUp(){
    userSeq=[];
    level++;
    h3.innerHTML=`Level ${level}`
    let randNum=Math.floor(Math.random()*3);
    let btn = document.querySelector(`#${btns[randNum]}`);
    console.log(randNum);
    gameSeq.push(btns[randNum]);
    console.log(gameSeq);
    gameFlash(btn);
}

function checkSeq(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        highScore=Math.max(highScore,level);
        h3.innerHTML=`Game Over. Your Score was ${level}Press any key to Restart`;
        let h2=document.querySelector("h2");
        h2.innerText=`High Score = ${highScore}`;
        reset();
    }
}

function btnPressed(){
    let btn = this;
    userFlash(btn);
    userSeq.push(btn.getAttribute("id"));
    checkSeq(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".box");
for(btn of allBtns){
    btn.addEventListener("click",btnPressed);
}

function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(() => {
        btn.classList.remove("gameFlash");
    }, (300));
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(() => {
        btn.classList.remove("userFlash");
    }, (300));
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}