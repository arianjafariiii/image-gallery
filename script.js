let scrollContainer = document.querySelector(".gallery");
let backButton = document.getElementById("bck-btn");
let nextBtn = document.getElementById("nxt-btn");


scrollContainer.addEventListener("wheel", (evt)=> {
    evt.preventDefault();
    scrollContainer.scrollLeft += evt.deltaY;
    scrollContainer.style.scrollBehavior="auto";
})


backButton.addEventListener("click", () => {
    scrollContainer.scrollLeft += 900;
    scrollContainer.style.scrollBehavior= "smooth";
});

nextBtn.addEventListener("click", () => {
    scrollContainer.scrollLeft -= 900;
    scrollContainer.style.scrollBehavior= "smooth";
});
