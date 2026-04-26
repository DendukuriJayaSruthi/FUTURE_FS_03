function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth"
  });
}

/* SEARCH FUNCTION */
document.getElementById("searchInput").addEventListener("keyup", function () {
  let input = this.value.toLowerCase();
  let items = document.querySelectorAll(".card");

  items.forEach(item => {
    let text = item.innerText.toLowerCase();

    if (text.includes(input)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});