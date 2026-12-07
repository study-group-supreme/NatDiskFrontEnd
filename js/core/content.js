function getPageImages(pageId){
    return apiGet(`${baseApiUrl}/content/page/${pageId}`);
}
function getEventImages(eventId){
    return apiGet(`${baseApiUrl}/content/event/${eventId}`);
}

function renderGallery(images) {
    return `
    <div class="gallery">
        ${images.map(image => `<img src="${image.contentUrl}" alt="${image.title}">`).join("")}
    </div>
    `
}