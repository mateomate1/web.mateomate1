function show() {
    var el = document.getElementById("menuList");
    el.style.display = "contents";
}

function hide() {
    var el = document.getElementById("menuList");
    el.style.display = "none";
}

function changeVisivility() {
    var el = document.getElementById("menuList");

    if (el.style.display === "none") {
        show();
    } else {
        hide();
    }
}
