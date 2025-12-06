const menu = document.getElementById("navMenu");
const openBtn = document.getElementById("openMenu");
const closeBtn = document.getElementById("closeMenu");

openBtn.onclick = () => {
    menu.style.display = "flex";
    openBtn.style.display = "none";
    closeBtn.style.display = "block";
}

closeBtn.onclick = () => {
    menu.style.display = "none";
    openBtn.style.display = "block";
    closeBtn.style.display = "none";
}
