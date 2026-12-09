const BASE_URL = "../api/";
const upgradeContainer = document.getElementById("upgradesBody");
const autoclickerContainer = document.getElementById("autoClickersBody");
const upgradeBtn = document.getElementsByName("createUpgradeBtn");
const autoClickerBtn = document.getElementsByName("createAutoClicker");

let upgrades = [];
let autoclickers = [];

async function upgradeBtnFunc(upgradeData) {
    await fetch(`${BASE_URL}upgrades`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(upgradeData)
    });
}

async function autoClickerBtnFunc(autoClickerData) {
    await fetch(`${BASE_URL}autoclickers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(autoClickerData)
    });
}

function deleteUpgrade(id) {
    if (confirm("Are you sure you want to delete?")) {
        fetch(`${BASE_URL}upgrades/${id}`, {
            method: "DELETE"
        });
    }
}

upgradeContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-button")) {
        let id = event.target.id;
        if (confirm("Are you sure you want to delete?")) {
            fetch(`${BASE_URL}upgrades/${id}`, {
                method: "DELETE"
            });
        }
        reloadPage();
    }
    if (event.target.classList.contains("edit-button")) {
        let id = event.target.id;
        let name = prompt("New name: ");
        let cost = prompt("New cost: ");
        let title = prompt("New title: ");
        let cps_multi = prompt("New clicks per second multiplier: ");
        let click_multi = prompt("New clicks multiplier: ");
        let upgradeData = {
            name: name,
            cost: cost,
            title: title,
            cpsMulti: cps_multi,
            clickMulti: click_multi
        };
        fetch(`${BASE_URL}upgrades/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(upgradeData)
        });
        reloadPage();
    }
})

autoclickerContainer.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-button")) {
        let id = event.target.id;
        if (confirm("Are you sure you want to delete?")) {
            fetch(`${BASE_URL}autoclickers/${id}`, {
                method: "DELETE"
            });
        }
        reloadPage();
    }
    if (event.target.classList.contains("edit-button")) {
        let id = event.target.id;
        let name = prompt("New name: ");
        let cost = prompt("New cost: ");
        let cps = prompt("New clicks per second: ");
        let title = prompt("New title: ");
        let autoClickerData = {
            name: name,
            cost: cost,
            cps: cps,
            title: title
        };
        fetch(`${BASE_URL}autoclickers/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(autoClickerData)
        });
        reloadPage();
    }
    
})

upgradeBtn[0].addEventListener("click", () => {
    let id = prompt("New id: ")
    let name = prompt("New name: ");
    let cost = prompt("New cost: ");
    let title = prompt("New title: ");
    let cps_multi = prompt("New clicks per second multiplier: ");
    let click_multi = prompt("New clicks multiplier: ");
    let upgradeData = {
        id: id,
        name: name,
        cost: cost,
        title: title,
        cpsMulti: cps_multi,
        clickMulti: click_multi
    }
    upgradeBtnFunc(upgradeData);
    reloadPage();
});

autoClickerBtn[0].addEventListener("click", () => {
    let id = prompt("New id: ")
    let name = prompt("New name: ");
    let cost = prompt("New cost: ");
    let cps = prompt("New clicks per second: ");
    let title = prompt("New title: ");
    let autoClickerData = {
        id: id,
        name: name,
        cost: cost,
        cps: cps,
        title: title
    }
    autoClickerBtnFunc(autoClickerData);
    reloadPage();
});

function updateUpgrades() {
    upgradeContainer.innerHTML = "";
    upgrades.forEach((upgrade) => {
        let row = document.createElement("tr");
        
        row.innerHTML = `
            <td>${upgrade.id}</td>
            <td>${upgrade.name}</td>
            <td>${upgrade.cost}</td>
            <td>${upgrade.title}</td>
            <td>${upgrade.cpsMulti}</td>
            <td>${upgrade.clickMulti}</td>
            <td>
                <button id="${upgrade.id}" type="button" class="edit-button" style="background-color: yellow;">Edit</button>
                <button id="${upgrade.id}" type="button" class="delete-button" style="background-color: red;">Delete</button>
            </td>
        `;
        
        upgradeContainer.appendChild(row);
    })
}

function updateAutoClickers() {
    autoclickerContainer.innerHTML = "";
    autoclickers.forEach((autoclickers) => {
        let row = document.createElement("tr");
        
        row.innerHTML = `
            <td>${autoclickers.id}</td>
            <td>${autoclickers.name}</td>
            <td>${autoclickers.cost}</td>
            <td>${autoclickers.title}</td>
            <td>${autoclickers.cps}</td>
            <td>
                <button id="${autoclickers.id}" type="button" class="edit-button" style="background-color: yellow;">Edit</button>
                <button id="${autoclickers.id}" type="button" class="delete-button" style="background-color: red;">Delete</button>
            </td>
        `;
        
        autoclickerContainer.appendChild(row);
    })
}

function reloadPage() {
    setTimeout(() => { location.reload();}, 100);
}

async function init(){
    let responseUpg = await fetch(`${BASE_URL}upgrades`)
    upgrades = await responseUpg.json()

    let responseAC = await fetch(`${BASE_URL}autoclickers`)
    autoclickers = await responseAC.json()

    updateUpgrades();
    updateAutoClickers();
   
}

init()