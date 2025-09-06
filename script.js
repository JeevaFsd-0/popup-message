let popup = document.getElementById("popup");
let submit = document.querySelector("#btn");
let ok = document.querySelector("#ok");

submit.addEventListener("click", function() {
    popup.classList.add("open-popup");
})

ok.addEventListener("click", function () {
    popup.classList.remove("open-popup");
})
