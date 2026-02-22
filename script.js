const elem = document.getElementById("element");
const code = document.getElementById("code");
const sliders = document.querySelectorAll(".sliders input");

sliders.forEach((slider)=> slider.addEventListener("input", generateShadow));

function generateShadow() {
    const shadowParams = getShadowParams();

}

function getShadowParams() {
    const hShadow = parseInt(document.getElementById("h-shadow").value);
    const vShadow = parseInt(document.getElementById("v-shadow").value);
    const blurRadius = parseInt(document.getElementById("blur-radius").value);
    const spreadRadius = parseInt(document.getElementById("spread-radius").value);
    const shadowColor = document.getElementById("shadow-color").value;
    const shadowColorOpacity = parseInt(document.getElementById("shadow-color-opacity").value).toFixed(1);

    const shadowInset = document.getElementById("shadow-inset").checked;

    return[
        hShadow,
        vShadow,
        blurRadius,
        spreadRadius,
        shadowColor,
        shadowColorOpacity,
        shadowInset
    ]
}