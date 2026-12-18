    const input = document.getElementById("widgetFilter");
    const cards = Array.from(document.querySelectorAll("#widgetGrid > li"));
    const count = document.getElementById("visibleCount");
    const empty = document.getElementById("emptyState");

    function filter() {
      const q = input.value.trim().toLowerCase();
      let shown = 0;

      for (const card of cards) {
        const label = card.querySelector(".row span")?.textContent.toLowerCase() || "";
        const match = label.includes(q);
        card.classList.toggle("hidden", !match);
        if (match) shown++;
      }

      count.textContent = `${shown}/${cards.length}`;
      empty.classList.toggle("show", shown === 0);
    }

    input.addEventListener("input", filter);
    filter();

    for (const card of cards) {
      const btn = card.querySelector(".copy-btn");
      const widget = card.querySelector(".preview > div[id]");
      if (!btn || !widget) continue;

      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(widget.outerHTML.trim());
          btn.textContent = "Copied";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "Copy";
            btn.classList.remove("copied");
          }, 1200);
        } catch {
          btn.textContent = "Error";
        }
      });
    }