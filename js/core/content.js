function getPageImages(pageId) {
    return apiGet(`${baseApiUrl}/content/page/${pageId}`);
}

function getEventImages(eventId) {
    return apiGet(`${baseApiUrl}/content/event/${eventId}`);
}

function getVenueImages(venueId) {
    return apiGet(`${baseApiUrl}/content/venue/${venueId}`);
}

function getEventTypeImages(eventTypeId) {
    return apiGet(`${baseApiUrl}/content/event-type/${eventTypeId}`);
}

function renderGallery(images, link) {
    return `
    <div class="gallery">
        ${images.map(image => `
            <figure class="gallery-item">
                <img src="${image.contentUrl}" alt="${image.title}">
                <button class="admin-only delete-image" onclick="deleteImage(${image.id})">Slet</button>
            </figure>        
        `).join("")}
    </div>
    <button class="admin-only" onclick='showAddImageForm(${JSON.stringify(link)})'>Tilføj Billede</button>
    <div id="add-image-form"></div>
    `;
}

function showAddImageForm(link) {
    const container = document.getElementById("add-image-form");

    container.innerHTML = `
    <div class="admin-form">
        <input type="text" id="new-image-title" placeholder="Titel">
        <input type="url" id="new-image-url" placeholder="Link til billede">
        <div class="admin-form-buttons">
            <button type="button" id="save-image">Gem</button>
            <button type="button" id="cancel-image">Annuller</button>
        </div>
    </div>
`;

    document.getElementById("save-image")
        .addEventListener("click", () => saveNewImage(link));

    document.getElementById("cancel-image")
        .addEventListener("click", () => container.innerHTML = "");
}

async function saveNewImage(link) {
    const title = document.getElementById("new-image-title").value;
    const contentUrl = document.getElementById("new-image-url").value;

    if(!title.trim() || !contentUrl.trim()){
        alert("Både titel og link skal udfyldes");
        return;
    }

    const result = await addImage(title, contentUrl, link);
    if(result === null){
        alert("Kunne ikke tilføje billede");
        return;
    }
    router();
}

async function addImage(title, contentUrl, link) {
    const body = {title, contentUrl, ...link};
    return apiPost(`${baseApiUrl}/content`, body);
}



async function deleteImage(id) {
    if (!confirm("Slet dette billede?")) return;

    const result = await apiDelete(`${baseApiUrl}/content/${id}`);
    if (result && result.error) {
        alert("Kunne ikke slette billedet");
        return;
    }
    router();
}

function renderTicketLink(event) {
    if (event.soldOut) {
        return `<p class="sold-out">Udsolgt</p>`
    }
    if (!event.ticketLink) {
        return "";
    }
    return `<a href="${event.ticketLink}" target="_blank" rel="noopener noreferrer" class="ticket-link">Køb billet</a>`;
}