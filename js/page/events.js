function renderEvents() {
    document.getElementById("app").innerHTML = `
    <h1>Opret et event</h1>
    <form class="admin-only" hidden id="create-event">
    <label for="title">Title</label>
    <input type="text" id="title" name="title" required>
    <label for="description">Beskrivelse</label>
    <input type="text" id="description" name="description" required>
    <label for="startTime">Start tidspunkt</label>
    <input type="datetime-local" id="startTime" name="startTime" required>
    <label for="eventType">Tema</label>
    <select id="eventType" name="eventType" required></select>
    <label for="venue">Vælg en venue</label>
    <select id="venue" name="venue"></select>
    <label for="ticketLink">Link til billet</label>
    <input type="url" id="ticketLink" name="ticketLink">
    
   <button type="submit">Opret</button>
   </form>
   <h1>Alle events</h1>
   <div id="all-events"></div>
`
    document.getElementById("create-event")
        .addEventListener("submit", saveEvent)
}

async function saveEvent(event) {
    //Stopper at siden genindlæses
    event.preventDefault();

    const body = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        startTime: document.getElementById("startTime").value,
        ticketLink: document.getElementById("ticketLink").value,
        soldOut: false,
        eventType: {id: Number(document.getElementById("eventType").value)},
        venue: {id: Number(document.getElementById("venue").value)}
    };

    const result = await apiPost(`${baseApiUrl}/event/post`, body);
    location.reload();

    if (result === null) {
        alert("Kunne ikke oprette eventet");
        return;
    }
    alert("Event oprettet");
    location.hash = "#events";
}

async function displayEvents() {
    const events = await apiGet(`${baseApiUrl}/event/get`);

    document.getElementById("all-events").innerHTML = events
        .map(event => `
            <div>
                <h1>${event.title}</h1>
                <h3>${event.description}</h3>
                <p>Starttidspunkt</p>
                <p>${event.startTime}</p>
                <p>Link til billetter</p>
                <p>${event.ticketLink}</p>
            </div>
        `)
        .join("");
}

async function loadEvents() {
    renderEvents();

    //Henter typer og venues
    const types = await apiGet(`${baseApiUrl}/eventtype/get`);
    const venues = await apiGet(`${baseApiUrl}/venues/true`);

    //Putter dem ind i dropdown
    document.getElementById("eventType").innerHTML = types
        .map(t => `<option value="${t.id}">${t.title}</option>`)
        .join("");

    document.getElementById("venue").innerHTML = venues
        .map(v => `<option value="${v.id}">${v.name}</option>`)
        .join("");
    await displayEvents();
}