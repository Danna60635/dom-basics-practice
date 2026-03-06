console.log("Script started");

let element = document.getElementById("id"); 

function changeColor() {
    console.log("click");
    let color = prompt("Enter a new color for the poem");
    let p = document.getElementById("poem");
    p.style.color = "pink";
    
}

function changeFontSize() {
    let newFont = prompt("Enter a new font for the poem");

}

function changePoem() {
    let title = prompt("Enter title of poem");

    let text = prompt("Enter text of new poem");
    
}