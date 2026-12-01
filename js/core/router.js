function navigate(page) {
    if (page === "faq") loadFaq();
    else if (page === "opret-venue") loadCreateVenue();
    else loadHome();
}

function router() {
    const page = location.hash.replace("#", "") || "home";
    navigate(page);
}

window.addEventListener("hashchange", router);
router();