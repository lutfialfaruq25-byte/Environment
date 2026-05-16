window.addEventListener("scroll", function () {
        const header = document.getElementById("header-section");

        if (window.scrollY > 20) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      });

      

      // ── ABOUT TABS ──
      function switchTab(id, event) {
        document
          .querySelectorAll(".tab-content")
          .forEach((t) => t.classList.remove("active"));
        document
          .querySelectorAll(".tab-btn")
          .forEach((b) => b.classList.remove("active"));
        document.getElementById(id).classList.add("active");
        event.target.classList.add("active");
      }

      // ── EVENTS CAROUSEL ──
      let eventsPos = 0;
      const eventsTrack = document.getElementById("eventsTrack");
      function moveEvents(dir) {
        const card = eventsTrack.querySelector(".event-card");
        const cardW = card.offsetWidth + 24;
        const maxPos = -(eventsTrack.children.length - 3) * cardW;
        eventsPos = Math.min(0, Math.max(maxPos, eventsPos - dir * cardW));
        eventsTrack.style.transform = `translateX(${eventsPos}px)`;
      }

      // ── COUNTER ANIMATION ──
      function animateCounter(el) {
        const target = +el.getAttribute("data-target");
        const suffix = el.querySelector("span").textContent;
        let count = 0;
        const step = Math.ceil(target / 80);
        const timer = setInterval(() => {
          count = Math.min(count + step, target);
          el.innerHTML = count.toLocaleString() + "<span>" + suffix + "</span>";
          if (count >= target) clearInterval(timer);
        }, 18);
      }

      // ── INTERSECTION OBSERVER ──
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              const counter =
                entry.target.querySelector("[data-target]") ||
                (entry.target.hasAttribute("data-target")
                  ? entry.target
                  : null);
              if (counter) animateCounter(counter);
            }
          });
        },
        { threshold: 0.15 },
      );

      document
        .querySelectorAll(".fade-up")
        .forEach((el) => observer.observe(el));
      document.querySelectorAll(".stat-num[data-target]").forEach((el) => {
        const statObs = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              animateCounter(el);
              statObs.disconnect();
            }
          },
          { threshold: 0.5 },
        );
        statObs.observe(el);
      });

      // ── NAVBAR SCROLL BEHAVIOR ──
      const mainNav = document.getElementById("mainNav");
      const topbarWrap = document.getElementById("topbarWrap");

      window.addEventListener("scroll", () => {
        // Back to top button
        document
          .getElementById("backTop")
          .classList.toggle("visible", window.scrollY > 300);

        // Navbar + topbar morph
        if (window.scrollY > 20) {
          mainNav.classList.add("scrolled");
          topbarWrap.classList.remove("idle");
          topbarWrap.classList.add("scrolled");
        } else {
          mainNav.classList.remove("scrolled");
          topbarWrap.classList.remove("scrolled");
          topbarWrap.classList.add("idle");
        }
      });