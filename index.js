let ms = 0;
let seconds = 0;
let minutes = 0;
let timerId=null;
let running = false;

document.addEventListener("keydown", event => {
    if(event.key === " "){   
        if(!running){
            start();
        }
        else if(running){
            stop();
        }
    }
}
);


const start = () => {
    if (running) {
        alert("Already running")
        return;
    };

    timerId = setInterval(()=>{
        ms = ms + 1;

        if(ms>=100){
            seconds += 1;
            ms = 0;
        }
        if(seconds>=60){
            minutes += 1;
            seconds = 0
        }
        document.getElementById("time").textContent=`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`
        
    },10)
    running = true;
}

const stop = () =>{
    if(timerId!==null){
        clearInterval(timerId);
    }
    running = false;
}

const reset = () => {
    ms = 0;
    seconds = 0;
    minutes = 0;
    document.getElementById("time").textContent=`00:00:00`
    running = false;
}

//document.getElementById("time").textContent=`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`
