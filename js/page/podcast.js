function renderPodcast() {
    document.getElementById("app").innerHTML = `
    <h1 class="title-rim">Følg med i mine podcasts</h1>
    <button class="podcastButton" onclick="location.href='https://nicnatdisk.podbean.com/'">Se mere på vores Podbean side</button>
    <div class="podcast-list">
        <div class="podcast-item">
            <div class="podcast-player"><iframe src="https://www.podbean.com/player-v2/?i=s46vt-1bcb888&square=1" allowfullscreen scrolling="no" allow="encrypted-media *;"></iframe></div>
            <p>10 ret ukendte tracks, men føjfunk af den fedeste slags.</p>
        </div>
        <div class="podcast-item">
            <div class="podcast-player"><iframe src="https://www.podbean.com/player-v2/?i=brv53-1bbab24&square=1" allowfullscreen scrolling="no" allow="encrypted-media *;"></iframe></div>
            <p>OK, vi skruer lige en anelse (men kun en anelse) ned for den helt tunge funk
og byder indenfor til 10 fede tracks, du sandsynligvis ikke kender, men kommer til at elske.
Kendte og ukendte artister/bands:
The Temptations, Stargard, War, Whispers, Zapp, Yarbrough & Peoples, T-Connection og mere
i den dur. Funky og fedt!</p>
        </div>
        <div class="podcast-item">
            <div class="podcast-player"><iframe src="https://www.podbean.com/player-v2/?i=wu9dx-1baf9c3&square=1" allowfullscreen scrolling="no" allow="encrypted-media *;"></iframe></div>
            <p>Jeg har kompileret 10 tracks fra yderkanten af det store funkunivers.
Med mindre du er en vaskeægte funktrold, så kender du sandsynligvis
ingen af artisterne eller numrene. Men hvis du er fan af genren, så
er her 10 funkbaskere. Det er helt bevidst, at det er SÅ ukendt.
Men Gudfader, det er fedt!</p>
        </div>
    </div>
    `;
}
async function loadPodcast(){
    renderPodcast();
}