
// The function can handel as much as 2 levels of nesting of objects. I have not made it handel more then that.
function populateList(object) {
    const list = document.getElementById("listStart");

    for (let [x, value] of Object.entries(object)) {
        if (value instanceof Object) {
            let li = document.createElement("li");
            li.textContent = x + ":";
            list.appendChild(li);
            let ul = document.createElement("ul");
            for (let [y, innervalue] of Object.entries(value)) {
                if (innervalue instanceof Object) {
                    let li2 = document.createElement("li");
                    li2.textContent = y + ":";
                    ul.appendChild(li2);
                    let ul2 = document.createElement("ul");
                    for(let [z, innervalue2] of Object.entries(innervalue)) {
                        let li5 = document.createElement("li");
                        li5.textContent = z + ": " + innervalue2;
                        ul2.appendChild(li5);
                    };
                    ul.appendChild(ul2);
                    continue;
                }
                let li3 = document.createElement("li");
                li3.textContent = y + ": " + innervalue;
                ul.appendChild(li3);
            }
            list.appendChild(ul)
            continue;
        }
        let li4 = document.createElement("li");
        li4.textContent = x + ": " + value;
        list.appendChild(li4);
    }
}

const person = {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
        street: "Kulas Light",
        suite: "Apt. 556",
        city: "Gwenborough",
        zipcode: "92998-3874",
        geo: {
            lat: "-37.3159",
            lng: "81.1496"
        }
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
        name: "Romaguera-Crona",
        catchPhrase: "Multi-layered client-server neural-net",
        bs: "harness real-time e-markets"
    }
};

populateList(person);