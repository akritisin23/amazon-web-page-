
const backToTop = document.querySelector(".foot-panel1");

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const searchIcon = document.querySelector(".search-icon");
const searchInput = document.querySelector(".search-input");

searchIcon.addEventListener("click", () => {
    if(searchInput.value !== "") {
        alert("Searching for: " + searchInput.value);
    } else {
        alert("Please enter something to search!");
    }
});