const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    document.querySelectorAll(".music-player").forEach(function (song) {
      song.style.display = song.textContent.toLowerCase().includes(searchText)
        ? ""
        : "none";
    });
  });
}
