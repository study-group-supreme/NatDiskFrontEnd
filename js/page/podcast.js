function renderPodcast() {
    document.getElementById("app").innerHTML`
    <h1>Følg med i mine podcasts</h1>
<div style="max-width: 100vh;">
<div style="left: 0; width: 100%; height: 0; position: relative; padding-bottom: 100%;"><iframe src="https://www.podbean.com/player-v2/?i=s46vt-1bcb888&square=1" style="top: 0; left: 0; width: 100%; height: 100%; position: absolute; border: 0;" allowfullscreen scrolling="no" allow="encrypted-media *;"></iframe>
</div>
</div>
`
}

async function loadPodcast() {
    renderPodcast()
}