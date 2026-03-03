let count = 0;
function addValue(val){
    document.getElementById("display").value+= val;
}

function calculate(){
    let display =
    document.getElementById("display");
    try{
        display.value =
        eval(display.value);
        count++;
        document.getElementById("progressBar").value = count;
    }
    catch{
        display.value = "Error";
    }
}

function clearDisplay(){
    document.getElementById("display").value="";
}

function deleteLast(){
    let display =
    document.getElementById("dispaly");
    display.value = display.value.slice(0, -1);
}

document.addEventListener("keydown" , function(event){
    if(event.key === "Enter"){
        calculate()
    }
});

const dialog = document.getElementById('myDialog');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
openBtn.addEventListener('click', () => dialog.showModal());
closeBtn.addEventListener('click', () => dialog.close());