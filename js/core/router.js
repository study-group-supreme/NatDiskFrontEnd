function navigate(page, id) {
    if (page === "faq") loadFaq();
    else if (page === "events") loadEvents();
    else if (page === "about") loadAbout();
    else if (page === "about-edit") loadAboutEdit();
    else if (page === "venues") loadVenues();
    else if (page === "venue") loadVenueDetail(id);
    else loadHome();
}

function router() {
    const [page, id] = location.hash.replace("#", "").split("/");
    navigate(page || "home", id);
}

window.addEventListener("hashchange", router);
router();