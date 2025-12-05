// =============================
// Uppgift 4 - Skapa variabler
// =============================


const divStyleCheckbox = document.getElementById("divStyle");


const textFields = document.getElementsByClassName("textfield");


const removeButton = document.querySelector("#removeDivBtn");


const outputDiv = document.getElementById("outputDiv");





// =============================
// Uppgift 5 - Fördefinierad funktion
// =============================


function handleTextFieldEvent(e) {
    
    console.log("Target element:", e.target);

    const targetName = e.target.name;
    console.log("Target name:", targetName);

   
    if (targetName === "content") {
        
        const contentValue = e.target.value;

       
        outputDiv.innerHTML = contentValue;
    }
}

// =============================
// Uppgift 6 - Koppla eventlyssnare
// =============================

divStyleCheckbox.addEventListener("change", function () {

    let colorInput = null;

    for (let i = 0; i < textFields.length; i++) {
        if (textFields[i].name === "color") {
            colorInput = textFields[i];
            break;
        }
    }

    if (colorInput === null) {
        console.warn("Kunde inte hitta textfältet med name='color'.");
        return;
    }

   
    const chosenColor = colorInput.value;

   
    outputDiv.style.backgroundColor = chosenColor;
});


for (let i = 0; i < textFields.length; i++) {
    textFields[i].addEventListener("input", handleTextFieldEvent);
}


removeButton.addEventListener("click", function () {
   
    outputDiv.remove();

   
    console.log("Div-elementet har tagits bort från DOM-trädet.");
});
