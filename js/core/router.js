function navigate(page) {
    if (page === "faq") loadFaq();
    else if (page === "events") loadEvents();
    else if (page === "about") loadAbout();
    else if (page === "about-edit") loadAboutEdit();
    else if (page === "venues") loadVenues();
    else loadHome();
}

function router() {
    const page = location.hash.replace("#", "") || "home";
    navigate(page);
}

window.addEventListener("hashchange", router);
router();