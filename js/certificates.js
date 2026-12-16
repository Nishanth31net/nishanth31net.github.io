const dialog=document.querySelector('#cert-dialog');
const image=document.querySelector('#dialog-img');
const original=document.querySelector('#dialog-link');
document.querySelectorAll('.certificate-link').forEach(link=>{
 link.addEventListener('click',e=>{
  if(!dialog || typeof dialog.showModal!=='function' || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const title=link.dataset.certificate;
  document.querySelector('#dialog-title').textContent=title;
  image.src=link.getAttribute('href');image.alt=title+' certificate preview';
  original.href=link.href;
  dialog.showModal();
 });
});
document.querySelector('#close-dialog')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
const grid=document.querySelector('#cert-grid'),search=document.querySelector('#search'),category=document.querySelector('#category'),count=document.querySelector('#result-count'),empty=document.querySelector('#empty');
function filter(){
 if(!grid)return;
 const query=search.value.trim().toLowerCase();
 let visible=0;
 for(const card of grid.children){
  const show=(category.value==='All'||card.dataset.category===category.value)&&card.textContent.toLowerCase().includes(query);
  card.hidden=!show;if(show)visible++;
 }
 count.textContent=visible+' of '+grid.children.length+' certificates listed';empty.hidden=visible!==0;
}
search?.addEventListener('input',filter);category?.addEventListener('change',filter);filter();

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

(() => {
    const previewLink = document.querySelector("#dialog-link");

    if (!previewLink) return;

    const downloadBtn = document.createElement("a");

    downloadBtn.className = "btn primary";
    downloadBtn.textContent = "↓ Download Certificate";
    downloadBtn.style.margin = "12px";
    downloadBtn.setAttribute("download", "");
    downloadBtn.hidden = true;

    previewLink.insertAdjacentElement(
        "afterend",
        downloadBtn
    );

    document.querySelectorAll(".certificate-link")
        .forEach(link => {
            link.addEventListener("click", () => {
                const title = link.dataset.certificate;

                downloadBtn.href = link.href;

                downloadBtn.download =
                    title.replace(/[^a-zA-Z0-9-]/g, "_")
                    + ".webp";

                downloadBtn.hidden = false;
            });
        });
})();

