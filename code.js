let mcan = document.getElementById("mcan");
mcan.width = window.innerWidth;
mcan.height = window.innerHeight*0.9;
let mctx = mcan.getContext("2d");
mctx.font = "20px Arial";

let funcButtonsDiv = document.getElementById("funcbuttonsdiv");
let icons = ["+", "-", "*", "/"];
let startNumber = Math.floor(Math.random()*100)+1;
let endNumber = Math.floor(Math.random()*100)+1;
let funcPlacing;

let funcs = [];
for (let i=0; i<5; i++) {
    new1to1Func();
}
let funcConnections = [];

let placedFuncs = [{type: "input", output: {n: startNumber, q: 100}, func: {icon: "start: "+startNumber}, x: 100, y: 100}];
drawPlacedFuncs();

function determineOutputs(){
    for (let i=1; i<placedFuncs.length; i++) {
        placedFuncs[i].output = placedFuncs[i].func.func(placedFuncs[i-1].output);
    }
}

function drawPlacedFuncs(){
    determineOutputs();
    mctx.fillStyle = "black"
    mctx.fillRect(0, 0, mcan.width, mcan.height);
    mctx.strokeStyle = "gray";
    mctx.fillStyle = "gray";
    for (let i=0; i<funcConnections.length; i+=2) {
        let func1 = placedFuncs[funcConnections[i]];
        let func2 = placedFuncs[funcConnections[i+1]];
        mctx.beginPath();
        mctx.moveTo(func1.x, func1.y);
        mctx.lineTo(func2.x, func2.y);
        mctx.stroke();
        mctx.fillText(func1.output.n, (func1.x+func2.x)/2, (func1.y+func2.y)/2);
    }
    mctx.fillStyle = "white";
    for (let i=0; i<placedFuncs.length; i++) {
        let func = placedFuncs[i];
        mctx.fillText(func.func.icon, func.x, func.y);
    }
    mctx.fillText("end: "+endNumber, mcan.width-200, mcan.height-100);
    if (placedFuncs[placedFuncs.length-1].output.n == endNumber) {
        mctx.fillStyle = "green";
        mctx.font = "100px Arial";
        mctx.fillText("You win!", 300, 300);
    }
}

function applyMathFunc(whichFunc, n1, n2){
    if (whichFunc == 0) {
        return n1+n2;
    } else if (whichFunc == 1) {
        return n1-n2;
    } else if (whichFunc == 2) {
        return n1*n2;
    } else if (whichFunc == 3) {
        return Math.round(n1/n2);
    }
}

function new1to1Func(){
    let randomNum = Math.floor(Math.random()*10)+1;
    let choosing = Math.floor(Math.random()*4);
    // n is number, q is quantity
    let func = (input)=>{return {n: applyMathFunc(choosing, input.n, randomNum), q: input.q}};
    let icon = icons[choosing]+randomNum;
    let button = document.createElement("button");
    button.innerText = icon;
    funcButtonsDiv.appendChild(button);
    let id = funcs.length;
    funcs.push({
        id: id,
        icon: icon,
        func: func,
        button: button
    });
    button.addEventListener("click", ()=>{
        funcPlacing = id;
    });
}

mcan.addEventListener("mousemove", (event)=>{
    if (funcPlacing != undefined) {
        drawPlacedFuncs();
        mctx.fillStyle = "white";
        mctx.fillText(funcs[funcPlacing].icon, event.x, event.y);
    }
});

mcan.addEventListener("click", (event)=>{
    if (funcPlacing != undefined) {
        placedFuncs.push({type: "normal", x: event.x, y: event.y, func: funcs[funcPlacing]});
        funcConnections.push(placedFuncs.length-2, placedFuncs.length-1);
        funcPlacing = undefined;
        drawPlacedFuncs();
    }
});