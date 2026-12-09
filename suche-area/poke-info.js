

function getInfoInInch(ID) {
    const inch = 2.54;
    const valueOfPouces = allPokemeonImages[ID].height;
    valueOfPouces.toFixed(2).replace(".", ",")
    const res = valueOfPouces * inch;
    return res.toFixed(2).replace(".", ",") + " cm";
}

function getInfoInPfund(ID) {
    const inch = 2.20462262;
    const valueOfPouces = allPokemeonImages[ID].height;
    valueOfPouces.toFixed(2).replace(".", ",")
    const res = valueOfPouces * inch;
    return res.toFixed(2).replace(".", ",") + " cm";
}

function getInfoAbility(obj) {
    let resultat = "";

    for (let i = 0; i < obj.abilities.length; i++) {
        resultat = resultat + obj.abilities[i].ability.name;

        if (i < obj.abilities.length - 1) {
            resultat = resultat + ", ";
        }
    }
    return resultat;

}



function getChartData(obj) {
    let labels = [];
    let data = [];

    for (let i = 0; i < obj.stats.length; i++) {
        let nameStat = obj.stats[i].stat.name.replace("special", "Sp.").replace("-", " ");
        labels.push(nameStat);
        data.push(obj.stats[i].base_stat);
    }

    return { labels: labels, data: data };
}

// build my chart graphique
function renderChart(ID) {
    const canvas = document.getElementById("chart-" + ID);
    if (!canvas) return;


    const pokemon = allPokemeonImages[ID];
    const chartData = getChartData(pokemon);


    if (canvas.chart) {
        canvas.chart.destroy();
    }
    // config chart bar
    canvas.chart = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: chartData.labels,
            datasets: [{
                label: pokemon.name.toUpperCase(),
                data: chartData.data,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 205, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(201, 203, 207, 0.2)'
                ],

                borderColor: [
                    'rgb(255, 99, 132)',
                    'rgb(255, 159, 64)',
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(54, 162, 235)',
                    'rgb(153, 102, 255)',
                    'rgb(201, 203, 207)'
                ],
                borderWidth: 1,
                pointBackgroundColor: 'rgba(99, 144, 240, 1)'
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {

                x: {
                    beginAtZero: true,
                    suggestedMax: 150,
                    ticks: { display: false },
                    grid: {
                        display: false,

                        drawBorder: false
                    }
                },

                y: {
                    ticks: {
                        color: '#333',
                        font: { weight: '900' }
                    }
                }
            },
            plugins: {
                legend: { display: false },

                datalabels: {
                    anchor: 'start',
                    align: 'right',
                    offset: 5,
                    color: '#000',
                    font: {
                        weight: 'bold',
                        size: 12
                    }
                }
            }
        }
    });

}


function showTab(event, id, tabName) {

    //  Prevents the page from jumping to the top 
    event.preventDefault();

    // You retrieve the card of the Pokémon in question
    const card = document.getElementById("pokemon_wrapper_" + id);

    //Hide ALL the content
    const allContents = card.querySelectorAll(".tab-content");
    for (let i = 0; i < allContents.length; i++) {
        allContents[i].classList.remove("active");
    }


    // 4. Display ONLY the requested content
    const selectedContent = document.getElementById(tabName + "-content-" + id);
    if (selectedContent) {
        selectedContent.classList.add("active");
    }

    // We change the colour of the link
    const allLinks = card.querySelectorAll(".tab-link");
    for (let i = 0; i < allLinks.length; i++) {
        allLinks[i].classList.remove("active");
    }
    event.target.classList.add("active");

    if (tabName === "stats") {
        renderChart(id);
    }
}


function renderDialogChart(ID) {
    const canvas = document.getElementById("dialog-chart-" + ID);
    if (!canvas) return;


    const pokemon = allPokemeonImages[ID];
    const chartData = getChartData(pokemon);


    if (canvas.chart) {
        canvas.chart.destroy();
    }
    // config chart bar
    canvas.chart = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: chartData.labels,
            datasets: [{
                label: pokemon.name.toUpperCase(),
                data: chartData.data,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 205, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(201, 203, 207, 0.2)'
                ],

                borderColor: [
                    'rgb(255, 99, 132)',
                    'rgb(255, 159, 64)',
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(54, 162, 235)',
                    'rgb(153, 102, 255)',
                    'rgb(201, 203, 207)'
                ],
                borderWidth: 1,
                pointBackgroundColor: 'rgba(99, 144, 240, 1)'
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {

                x: {
                    beginAtZero: true,
                    suggestedMax: 150,
                    ticks: { display: false },
                    grid: {
                        display: false,

                        drawBorder: false
                    }
                },

                y: {
                    ticks: {
                        color: '#333',
                        font: { weight: '900' }
                    }
                }
            },
            plugins: {
                legend: { display: false },

                datalabels: {
                    anchor: 'start',
                    align: 'right',
                    offset: 5,
                    color: '#000',
                    font: {
                        weight: 'bold',
                        size: 12
                    }
                }
            }
        }
    });

}

/*
function showDialogTab(event, tabName, ID) {
    event.preventDefault();
    const dialog = document.getElementById("dialog");


    const allContents = dialog.querySelectorAll(".tab-content");
    for (let i = 0; i < allContents.length; i++) {
        allContents[i].classList.remove("active");
    }


    const selectedContent = document.getElementById("dialog-" + tabName + "-content");
    if (selectedContent) {
        selectedContent.classList.add("active");
    }


    const allLinks = dialog.querySelectorAll(".tab-link");
    for (let i = 0; i < allLinks.length; i++) {
        allLinks[i].classList.remove("active");
    }
    event.target.classList.add("active");


    if (tabName === "stats") {
        setTimeout(() => {
            renderDialogChart(ID);
        }, 50);
    }
} */