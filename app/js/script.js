const toggle = document.querySelector(".card__toggle");
const share = document.querySelector(".info__share");
const triangle = document.querySelector(".triangle");

share.addEventListener("click", () => {

    if (toggle.classList.contains("visible")) {

        toggle.classList.remove("visible");
        toggle.classList.add("invisible");

        triangle.classList.add("invisible");
        triangle.classList.remove("visible");

        document.getElementById("share").style.color = "hsl(214, 17%, 51%)";
        document.getElementById("share").style.backgroundColor = "hsl(210, 46%, 95%)";
    } 
    
    else {
        toggle.classList.remove("invisible");
        toggle.classList.add("visible");

        triangle.classList.remove("invisible");
        triangle.classList.add("visible");

        document.getElementById("share").style.backgroundColor = "hsl(214, 17%, 51%)";
        document.getElementById("share").style.color = "hsl(210, 46%, 95%)";
    }
})