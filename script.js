document.getElementById("year").textContent = new Date().getFullYear();

// Copy the email address. The button only shows where the browser allows it.
const copy = document.getElementById("copy");
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.textContent);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Couldn’t copy";
    }
    setTimeout(() => (copy.textContent = "Copy"), 2000);
  });
}

// The wren hops when you click or tap it.
const wren = document.getElementById("wren");
if (wren) {
  wren.addEventListener("click", () => wren.classList.add("hop"));
  wren.addEventListener("animationend", () => wren.classList.remove("hop"));
}
