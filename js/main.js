
// Generate menu cards from the items array
function renderCards() {
    const menu = document.querySelector("#menu");

    if (!menu) {
        return;
    }

    menu.innerHTML = items.map(item => `
        <div class="col-12 md:col-6 lg:col-3">
            <article class="card h-100">

                <img src="${item.image}"
                    class="card-img-top w-100 ratio-4x3 object-fit-cover"
                    alt="${item.alt}">

                <div class="card-body">

                    <p class="item-category">
                        ${item.category}
                    </p>

                    <h3 class="card-title">
                        ${item.title}
                    </h3>

                    <p class="card-text">
                        ${item.description}
                    </p>

                    <p class="item-price">
                        $${item.price.toFixed(2)}
                    </p>

                    <div class="card-actions">

                        <a href="detail.html?id=${item.id}"
                            class="btn-solid theme-primary">
                            Details
                        </a>

                        <button type="button"
                            class="btn-solid theme-primary save-btn"
                            data-id="${item.id}"
                            aria-pressed="false">
                            ♡ Save
                        </button>

                    </div>

                </div>

            </article>
        </div>
    `).join("");
}

renderCards();
