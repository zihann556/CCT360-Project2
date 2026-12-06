

// Create a menu card
function cardHTML(item) {
    return `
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
    `;
}


// Display all menu cards
function renderCards() {
    const menu = document.querySelector("#menu");

    if (menu) {
        menu.innerHTML = items.map(cardHTML).join("");
    }
}

renderCards();


const themeBtn = document.querySelector("#themeToggle");

if (themeBtn) {
    // Switch between light and dark mode
    themeBtn.addEventListener("click", () => {
        const root = document.documentElement;

        const goDark =
            root.getAttribute("data-bs-theme") !== "dark";

        root.setAttribute(
            "data-bs-theme",
            goDark ? "dark" : "light"
        );

        themeBtn.textContent =
            goDark ? "Light Mode" : "Dark Mode";

        themeBtn.setAttribute("aria-pressed", goDark);
    });
}


const savedIds = [];
const savedCount = document.querySelector("#savedCount");
const menu = document.querySelector("#menu");

if (menu && savedCount) {
    // Save or unsave an item and update the counter
    menu.addEventListener("click", event => {

        const btn = event.target.closest(".save-btn");

        if (!btn) return;

        const id = Number(btn.dataset.id);
        const isSaved = btn.classList.toggle("is-saved");

        btn.textContent = isSaved ? "♥ Saved" : "♡ Save";

        btn.setAttribute("aria-pressed", isSaved);

        if (isSaved) {
            savedIds.push(id);
        } else {
            savedIds.splice(savedIds.indexOf(id), 1);
        }

        savedCount.textContent = savedIds.length;
    });
}


// Create a product directory item
function directoryHTML(item) {
    return `
        <div class="directory-item">

            <img src="${item.image}"
                class="directory-image"
                alt="${item.alt}">

            <div class="directory-info">
                <h3>${item.title}</h3>
                <p>${item.category} · $${item.price.toFixed(2)}</p>

                <a href="detail.html?id=${item.id}"
                    class="btn-solid theme-primary">
                    View Details
                </a>
            </div>

        </div>
    `;
}


// Display the product directory
function renderDirectory() {
    const strawberryList =
        document.querySelector("#strawberryList");

    const blueberryList =
        document.querySelector("#blueberryList");

    // Find strawberry products
    const strawberries = items.filter(item =>
        item.title.includes("Strawberry")
    );

    // Find blueberry products
    const blueberries = items.filter(item =>
        item.title.includes("Blueberry")
    );

    strawberryList.innerHTML =
        strawberries.map(directoryHTML).join("");

    blueberryList.innerHTML =
        blueberries.map(directoryHTML).join("");
}


// Display the selected product
function renderDetail() {
    const detailTitle =
        document.querySelector("#detailTitle");

    if (!detailTitle) {
        return;
    }

    const directory =
        document.querySelector("#detailDirectory");

    const productDetail =
        document.querySelector("#productDetail");

    const params =
        new URLSearchParams(window.location.search);

    const id = Number(params.get("id"));

    let selectedItem = null;

    for (const item of items) {
        if (item.id === id) {
            selectedItem = item;
        }
    }

    if (!selectedItem) {
        renderDirectory();
        directory.classList.remove("d-none");
        productDetail.classList.add("d-none");
        return;
    }

    directory.classList.add("d-none");
    productDetail.classList.remove("d-none");

    detailTitle.textContent = selectedItem.title;

    document.querySelector("#detailLead").textContent =
        selectedItem.description;

    document.querySelector("#detailDescription").textContent =
        selectedItem.description;

    const detailImage =
        document.querySelector("#detailImage");

    detailImage.setAttribute("src", selectedItem.image);
    detailImage.setAttribute("alt", selectedItem.alt);

    document.querySelector("#detailCategory").textContent =
        selectedItem.category;

    document.querySelector("#detailPrice").textContent =
        "$" + selectedItem.price.toFixed(2);

    document.querySelector("#detailIngredients").textContent =
        selectedItem.ingredients;

    document.querySelector("#faqIngredients").textContent =
        selectedItem.ingredients;
}

renderDetail();


const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message && charCount) {
    // Count characters as the user types
    message.addEventListener("input", () => {
        charCount.textContent =
            message.value.length + " / 500 characters";
    });
}


const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    const fields = contactForm.querySelectorAll(
        "input, select, textarea"
    );

    const confirmation =
        document.querySelector("#formConfirmation");

    // Check form inputs and display a confirmation message
    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        let isValid = true;
        let firstInvalid = null;

        confirmation.textContent = "";

        for (const field of fields) {

            if (!field.checkValidity()) {

                field.classList.add("is-invalid");
                field.setAttribute("aria-invalid", "true");

                isValid = false;

                if (!firstInvalid) {
                    firstInvalid = field;
                }

            } else {

                field.classList.remove("is-invalid");
                field.removeAttribute("aria-invalid");

            }
        }

        if (!isValid) {
            firstInvalid.focus();
            return;
        }

        const firstName =
            document.querySelector("#firstName").value;

        confirmation.textContent =
            "Thank you, " + firstName +
            "! Your form has been completed successfully.";

        contactForm.reset();

        charCount.textContent = "0 / 500 characters";

    });

    for (const field of fields) {

        // Remove the error when the input becomes valid
        field.addEventListener("input", () => {

            if (field.checkValidity()) {
                field.classList.remove("is-invalid");
                field.removeAttribute("aria-invalid");
            }

            confirmation.textContent = "";

        });
    }
}


const decreaseBtn = document.querySelector("#decreaseBtn");
const increaseBtn = document.querySelector("#increaseBtn");
const quantity = document.querySelector("#quantity");
const totalPrice = document.querySelector("#totalPrice");
const detailPrice = document.querySelector("#detailPrice");

if (decreaseBtn && increaseBtn && quantity && totalPrice && detailPrice) {

    let count = 1;

    const price = Number(detailPrice.textContent.replace("$", ""));

    if (price > 0) {

        totalPrice.textContent = "$" + price.toFixed(2);

        // Increase the quantity and update the total price
        increaseBtn.addEventListener("click", () => {
            count++;

            quantity.textContent = count;
            totalPrice.textContent = "$" + (price * count).toFixed(2);

            decreaseBtn.disabled = false;
        });

        // Decrease the quantity and update the total price
        decreaseBtn.addEventListener("click", () => {
            if (count > 1) {
                count--;
            }

            quantity.textContent = count;
            totalPrice.textContent = "$" + (price * count).toFixed(2);

            decreaseBtn.disabled = count === 1;
        });
    }
}
