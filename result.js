let progress = 0;

const bar = document.getElementById("bar");
const percent = document.getElementById("progress");
const status = document.getElementById("status");
const details = document.getElementById("details");


const messages = [
    "Analyzing responses...",
    "Checking project knowledge...",
    "Validating mathematical solution...",
    "Running final evaluation...",
    "Generating final report..."
];


let index = 0;


let timer = setInterval(()=>{

    progress += 10;

    bar.style.width = progress + "%";
    percent.innerHTML = progress + "%";


    if(progress % 20 === 0 && index < messages.length){

        status.innerHTML = messages[index];

        index++;

    }


    if(progress >= 100){

        clearInterval(timer);


        details.innerHTML =
        "Evaluation completed successfully.";


        setTimeout(()=>{

            window.location.href="surprise.html";

        },2500);

    }


},600);
