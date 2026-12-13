let images = document.querySelectorAll(".gallery-img");
function highlightImage(event) {
    console.log("Mouse over event triggered");
    event.target.style.border = "5px solid blue";
}
function unhighlightImage(event) {
    console.log("Mouse leave event triggered");
    event.target.style.border = "4px solid white";
}
function focusImage(event) {
    console.log("Focus event triggered");
    event.target.style.border = "5px solid orange";
}
function blurImage(event) {
    console.log("Blur event triggered");
    event.target.style.border = "4px solid white";
}
function addTabFocus() {

    console.log("The onload event was triggered");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to image " + (i + 1));
    }
}
for (let i = 0; i < images.length; i++) {

    images[i].addEventListener("mouseover", highlightImage);

    images[i].addEventListener("mouseleave", unhighlightImage);

    images[i].addEventListener("focus", focusImage);

    images[i].addEventListener("blur", blurImage);

}
window.addEventListener("load", addTabFocus);