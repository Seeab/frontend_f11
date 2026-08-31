// Funciones de lista de jugadores, mi idea es sacar estos datos de una api mas tarde, pero ahora para practicar hare esto
// Igualmente solo tendre que quitar la lista definida playerList y cambiarla por la obtención de los datos de la API (flask o fast api) aun no me decido cual
const playerList = [
    {id: 1, name: "Eduardo Vargas", position: "Striker", goals: 8, clubLogo: "https://c-darchile.cl/website/wp-content/uploads/2019/11/convenio-u-chile.png"}, 
    {id: 2, name: "Charles Aranguiz", position: "Midfielder", goals: 4, clubLogo: "https://c-darchile.cl/website/wp-content/uploads/2019/11/convenio-u-chile.png"}, 
    {id: 3, name: "Igor Lichnovsky", position: "Centre-Backs", goals: 1, clubLogo: "https://c-darchile.cl/website/wp-content/uploads/2019/11/convenio-u-chile.png"} 
    ];


function reviewPlayerCards(players){
    // Early return, ahora que lo leo es algo que yo ya hacia implicitamente antes de iterar listas, para ver que no esten vacias
    if (!players || players.length === 0) {
        console.warn("The list must contain players");
        return;
    }

    //Obtenemos los jugadores para inyectarlos en el html
    const container = document.getElementById("players-container");
    // Aca iremos dejando los jugadores y sus estadisticas a medida que vamos iterando el array
    let playerCards = "";
    // Iteramos y creamos el playercard para cada jugador y sus estadisticas para inyectarlas en el div card
    players.forEach(player => {
        playerCards += `
            <div class="card">
                <img class="club-img" src="${player.clubLogo}" alt="Logo del club">
                <div class="card-content">
                <h3>${player.name}</h3>
                <p>Position: ${player.position}</p>
                <p>Goals: ${player.goals}</p>
            </div>
            </div>
        `;
    });
    // Se las paso al contenedor html
    container.innerHTML = playerCards;
}
// Ejecutamos el metodo
reviewPlayerCards(playerList);