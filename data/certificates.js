
(() => {
    const gallery = document.querySelector("#cert-grid");
    const dropdown = document.querySelector("#category");

    if (!gallery || !dropdown) return;

    const priority = [
        "Internship",
        "Participation",
        "Cybersecurity",
        "AI",
        "Programming",
        "Software development",
        "Analytics",
        "Database",
        "Cloud",
        "Professional skills",
        "Other"
    ];

    const cards = Array.from(gallery.children);

    // Rename Activities to Participation
    cards.forEach(card => {
        if (card.dataset.category === "Activities") {
            card.dataset.category = "Participation";

            const tag = card.querySelector(".tag");
            if (tag) tag.textContent = "Participation";
        }
    });

    // Sort certificates by category priority
    const rank = name => {
        const index = priority.indexOf(name);
        return index === -1 ? priority.length : index;
    };

    cards.sort((a, b) =>
        rank(a.dataset.category) - rank(b.dataset.category)
    );

    cards.forEach(card => gallery.appendChild(card));

    // Reorder category dropdown
    const categories = [...new Set(
        cards.map(card => card.dataset.category)
    )];

    dropdown.replaceChildren(
        new Option("All categories", "All")
    );

    categories.sort((a, b) => rank(a) - rank(b));

    categories.forEach(name => {
        dropdown.add(new Option(
            name === "Analytics" ? "Data Analytics" : name,
            name
        ));
    });

    filter();
})();
// Certificate cards are now declared directly in index.html and certificates.html for accessibility and SEO.
