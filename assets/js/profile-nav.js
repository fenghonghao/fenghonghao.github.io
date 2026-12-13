// Keep the theme's regular page links as a fallback without JavaScript.
const profileNav = document.querySelector("#navbarNav");
if (profileNav) {
  const links = [...profileNav.querySelectorAll("a.nav-link")].filter((link) => {
    const section = link.pathname.split("/").filter(Boolean).pop();
    if (section === "publications" || section === "awards") {
      link.setAttribute("href", "#" + section);
    } else if (link.pathname !== location.pathname) {
      return false;
    }
    return true;
  });

  function markSection() {
    const section = links.find((link) => link.hash === location.hash) || links[0];
    for (const link of links) {
      link.parentElement.classList.toggle("active", link === section);
      if (link === section) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  for (const link of links) {
    link.querySelector(".sr-only")?.remove();
    link.addEventListener("click", () => {
      document.querySelector('[data-nav-toggle="navbarNav"][aria-expanded="true"]')?.click();
    });
  }
  window.addEventListener("hashchange", markSection);
  markSection();
}
