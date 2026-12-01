//Bygger faq
function renderFAQ(blocks) {
    const items = blocks.map(block => `
        <details>
            <summary>${block.title}</summary>
            <div id="faq-body-${block.id}">
                <p>${block.text}</p>
                <button onclick="startEditFaq(${block.id})">Rediger</button>
                <button onclick="removeTextBlock(${block.id})">Slet tekst</button>
            </div>
        </details>
    `).join("");

    document.getElementById("app").innerHTML = `
        <h1>FAQ</h1>
        ${items}
    `;
}
//Komme ind på redigerings page
function startEditFaq(id) {
    const body = document.getElementById(`faq-body-${id}`);
    const title = body.closest("details").querySelector("summary").textContent;
    const text = body.querySelector("p").textContent;

    body.innerHTML = `
        <input type="text" id="faq-title-${id}" size="60">
        <textarea id="faq-text-${id}" rows="8" cols="80"></textarea>
        <button onclick="saveFaqBlock(${id})">Gem</button>
        <button onclick="loadFaq()">Annuller</button>`;

    document.getElementById(`faq-title-${id}`).value = title;
    document.getElementById(`faq-text-${id}`).value = text;
}
//gemme redigering
async function saveFaqBlock(id) {
    const title = document.getElementById(`faq-title-${id}`).value;
    const text = document.getElementById(`faq-text-${id}`).value;
    try {
        await apiPut(`http://localhost:8080/api/put/${id}`, { title, text });
        location.reload();
    } catch (error) {
        alert("Kunne ikke gemme: " + error.message);
    }
}
async function removeTextBlock(id) {
    if(!confirm("Slet denne block?")) return;
    try {
       const result = await apiDelete(`http://localhost:8080/api/delete/${id}`);
           if (result && result.error){
               alert("Kunne ikke slette " + result.error)
               return;
           }
        location.reload();
    } catch (error){
        alert("Kunne ikke slette: " + error.message)
    }
}

//Viser faq siden
async function loadFaq() {
    const blocks = await apiGet("http://localhost:8080/api/get?pageId=1");
    renderFAQ(blocks);
}