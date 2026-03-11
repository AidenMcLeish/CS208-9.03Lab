let subbtn = document.querySelector('input[type="submit"]');
subbtn.addEventListener("click",myLineUp)

function myLineUp(event){
    event.preventDefault();

    let checkArray = document.querySelectorAll("input:checked");
    let mainArray = [];
    let mainDate = document.querySelector('select[name="gameDate"]').value;

    for (let i=0;i<checkArray.length;i++){
        mainArray[i]=checkArray[i].value;
    }
    
    let result = document.getElementById("results");
    result.innerHTML = "Date: "+mainDate+"<br><br>"
    result.innerHTML += "<strong>"+mainArray[0]+" Line Up: </strong><br>";
    for (let i=1;i<mainArray.length;i++){
        result.innerHTML += ""+mainArray[i]+"<br>";
    }
    console.log(mainDate);
    console.log(mainArray[0] + " Line Up:");
    for (let i=1;i<mainArray.length;i++){
        console.log(mainArray[i]);
    }
}