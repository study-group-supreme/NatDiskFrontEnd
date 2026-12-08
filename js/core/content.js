function getPageImages(pageId){
    return apiGet(`${baseApiUrl}/content/page/${pageId}`);
}
function getEventImages(eventId){
    return apiGet(`${baseApiUrl}/content/event/${eventId}`);
}

function renderGallery(images) {
    return `
    <div class="gallery">
        ${images.map(image => `
            <figure class="gallery-item">
                <img src="${image.contentUrl}" alt="${image.title}">
                <button class="admin-only delete-image" onclick="deleteImage(${image.id})">Slet</button>
            </figure>        
        `).join("")}
    </div>
    `;
}

async function deleteImage(id){
    if(!confirm("Slet dette billede?")) return;

    const result = await apiDelete(`${baseApiUrl}/content/${id}`);
    if(result && result.error) {
        alert("Kunne ikke slette billedet");
        return;
    }
    router();
}