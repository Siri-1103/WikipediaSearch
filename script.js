async function searchWikipedia() {
    const input = document.getElementById("searchInput");
    const results = document.getElementById("results");
    const loading = document.getElementById("loading");

    const query = input.value.trim();

    if (query === "") {
        results.innerHTML = "<p>Please enter a topic to search.</p>";
        return;
    }

    loading.innerHTML = "Searching...";
    results.innerHTML = "";

    try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=10&prop=pageimages%7Cextracts&exintro=1&explaintext=1&pithumbsize=200&format=json&origin=*`;

        const response = await fetch(url);
        const data = await response.json();

        loading.innerHTML = "";

        const pages = data.query?.pages;

        if (!pages) {
            results.innerHTML = "<p>No results found. Try another topic.</p>";
            return;
        }

        Object.values(pages).forEach(page => {
            const card = document.createElement("div");
            card.className = "result-card";

            const title = document.createElement("h5");
            title.textContent = page.title;

            const description = document.createElement("p");
            description.textContent = page.extract
                ? page.extract.substring(0, 300) + "..."
                : "No description available.";

            const link = document.createElement("a");
            link.href = `https://en.wikipedia.org/?curid=${page.pageid}`;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Read More";

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(link);

            results.appendChild(card);
        });

    } catch (error) {
        loading.innerHTML = "";
        results.innerHTML = "<p>Something went wrong. Please try again.</p>";
    }
}

document.getElementById("searchInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchWikipedia();
    }
});