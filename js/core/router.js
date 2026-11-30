function navigate(page) {
    if (page === "faq") loadFaq();
    else renderHome();
}

function router() {
    const page = location.hash.replace("#", "") || "home";
    navigate(page);
}

window.addEventListener("hashchange", router);
router();