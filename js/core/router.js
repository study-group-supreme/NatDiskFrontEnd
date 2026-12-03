function navigate(page) {
    if (page === "faq") loadFaq();
    else if (page === "events") loadEvents();
    else if (page === "about") loadAbout();
    else if (page === "about-edit") loadAboutEdit();
    else if (page === "admin-login") renderLoginPage();
    else loadHome();
}

function router() {
    const page = location.hash.replace("#", "") || "home";
    navigate(page);
    updateUi();
}

window.addEventListener("hashchange", router);
router();