const popup = document.getElementById("popup");

document.querySelectorAll(".hotspot").forEach((spot) => {
  spot.addEventListener("mouseenter", (e) => {
    popup.textContent = spot.dataset.label || "Kişi";
    popup.style.display = "block";
    popup.classList.add("show");
    positionPopup(e);
  });

  spot.addEventListener("mousemove", (e) => {
    positionPopup(e);
  });

  spot.addEventListener("mouseleave", () => {
    popup.classList.remove("show");
    setTimeout(() => {
      if (!popup.classList.contains("show")) {
        popup.style.display = "none";
      }
    }, 800); 
  });
});

function positionPopup(e) {
  const margin = 12;
  const rect = popup.getBoundingClientRect();
  let x = e.pageX + margin;
  let y = e.pageY + margin;

  if (x + rect.width > window.innerWidth - 6) {
    x = e.pageX - rect.width - margin;
  }
  if (y + rect.height > window.innerHeight - 6) {
    y = e.pageY - rect.height - margin;
  }

  popup.style.left = x + "px";
  popup.style.top = y + "px";
}

const toggleDebug = document.getElementById("toggleDebug");
toggleDebug?.addEventListener("change", (e) => {
  document.body.classList.toggle("debug-hotspots", e.target.checked);
});

document.querySelectorAll(".isim").forEach((isimEl) => {
  isimEl.addEventListener("click", () => {
    const label = isimEl.textContent.replace(/👨|👩|👧|👦|👴|👵/g, "").trim();
    const target = Array.from(document.querySelectorAll(".hotspot")).find(
      (h) => h.dataset.label.toLowerCase() === label.toLowerCase()
    );

    if (target) {
      target.classList.add("flash");
      popup.textContent = target.dataset.label;
      popup.style.display = "block";
      popup.classList.add("show");

      target.scrollIntoView({ behavior: "smooth", block: "center" });

      setTimeout(() => {
        target.classList.remove("flash");
        popup.classList.remove("show");
        popup.style.display = "none";
      }, 1500);
    }
  });
});
