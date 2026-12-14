function navigate(page, id) {
    if (page === "faq") loadFaq();
    else if (page === "events") loadEvents();
    else if (page === "about") loadAbout();
    else if (page === "venues") loadVenues();
    else if (page=== "venue") loadVenueDetail(Number(id));
    else if (page === "themes") loadThemes();
    else if (page === "theme") loadThemeDetail(Number(id));
    else if(page === "podcast") loadPodcast();
    else if (page === "newsletter") loadHome().then(scrollToNewsletter);
    else if (page === "admin-login") renderLoginPage();
    else loadHome();
}

function goTo(hash){
    if (location.hash === hash) {
        router();
    } else {
        location.hash = hash;
    }
}

function router() {
    const [page, id] = location.hash.replace("#", "").split("/");
    navigate(page || "home", id);
    updateUi();
}

window.addEventListener("hashchange", router);
router();
loadNavMenus();