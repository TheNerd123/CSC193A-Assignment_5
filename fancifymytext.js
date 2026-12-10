function biggerText() {
    const text = document.getElementById("myText");
    text.style.fontSize = "24pt";
}

function changeStyle() {
    const text = document.getElementById("myText");
    const fancy = document.getElementById("fancy");

    if (fancy.checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } 
    
    else {
        text.style.fontWeight = "normal";
        text.style.color = "";
        text.style.textDecoration = "none";
    }
}

function mooText() {
    const text = document.getElementById("myText");
    let sentences = text.value.toUpperCase().split(".");

    for (let i = 0; i < sentences.length - 1; i++) {

        if (sentences[i].trim() !== "") {
            sentences[i] = sentences[i].trimEnd() + "-Moo";
        }
    }

    text.value = sentences.join(".");
}