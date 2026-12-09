function fetchPage() {
    const url = "https://jsonplaceholder.typicode.com/users/1";

    fetch(url).then((response) => {
        if (!response.ok) {
            throw new Error("Error: " + response.status);
        }
        return response.json();
    }).then((post) => {
        console.log(post);
    })
}

fetchPage();