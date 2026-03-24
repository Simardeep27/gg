const formatter = new Intl.NumberFormat("en-US");

function setupTaglineRotation() {
  const tagline = document.querySelector("#hero-tagline");

  if (!tagline) {
    return;
  }

  const taglines = [
    "Budget clarity for the full graduate community",
    "Open books. Real accountability.",
    "Transparent funding for every GSO",
    "Graduate money, clearly explained",
    "Reliable stewardship for student fees"
  ];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let activeIndex = 0;

  window.setInterval(() => {
    const nextIndex = (activeIndex + 1) % taglines.length;
    tagline.classList.add("is-exiting");

    window.setTimeout(() => {
      tagline.textContent = taglines[nextIndex];
      tagline.classList.remove("is-exiting");
      tagline.classList.add("is-entering");

      requestAnimationFrame(() => {
        tagline.classList.remove("is-entering");
      });

      activeIndex = nextIndex;
    }, 220);
  }, 3200);
}

function setupPortraitFallback() {
  const frame = document.querySelector("#portrait-frame");
  const image = frame?.querySelector(".portrait-image");

  if (!frame || !image) {
    return;
  }

  const markAsLoaded = () => {
    if (image.naturalWidth > 0) {
      frame.classList.add("has-photo");
    }
  };

  image.addEventListener("load", markAsLoaded);
  image.addEventListener("error", () => {
    frame.classList.remove("has-photo");
  });

  if (image.complete && image.naturalWidth > 0) {
    markAsLoaded();
  }
}

function animateValue(element) {
  const target = Number(element.dataset.count || "0");
  const prefix = element.dataset.prefix || "";
  const duration = 1400;
  const startTime = performance.now();

  const tick = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    element.textContent = `${prefix}${formatter.format(current)}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
}

function setupRevealObserver() {
  const revealTargets = document.querySelectorAll(".reveal");
  const statTargets = document.querySelectorAll(".stat-value[data-count]");

  if (!("IntersectionObserver" in window)) {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
    statTargets.forEach((element) => animateValue(element));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));

  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        animateValue(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  statTargets.forEach((element) => statObserver.observe(element));
}

function setupShareButton() {
  const button = document.querySelector("#share-button");
  const message = document.querySelector("#share-message");

  if (!button || !message) {
    return;
  }

  button.addEventListener("click", async () => {
    const shareData = {
      title: "Tanuj Ahuja for GSG Treasurer",
      text: "Stewardship you can see. Funding you can feel.",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        message.textContent = "Thanks for sharing the campaign.";
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        message.textContent = "Campaign link copied to clipboard.";
        return;
      }

      message.textContent = "Copy the address bar URL to share this page.";
    } catch {
      message.textContent = "Sharing was canceled.";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupTaglineRotation();
  setupPortraitFallback();
  setupRevealObserver();
  setupShareButton();
});
