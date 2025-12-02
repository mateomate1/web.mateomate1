function show() {
    var el = document.getElementById("menuList");
    el.classList.remove("hidden");
}

function hide() {
    var el = document.getElementById("menuList");
    el.classList.add("hidden");
}

function changeVisivility() {
    var el = document.getElementById("menuList");
    if (el.classList.contains("hidden")) {
        show();
    } else {
        hide();
    }
}

window.addEventListener("scroll", function() {
    hide();
});
