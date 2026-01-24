class InventoryManagementSystem {
    constructor() {
        this.products = JSON.parse(localStorage.getItem("products")) || [];
        this.displayProducts();
    }

    addProduct() {
        const name = nameInput.value;
        const category = categoryInput.value;
        const quantity = Number(quantityInput.value);
        const price = Number(priceInput.value);

        if (!name || !category || quantity < 0 || !price) {
            alert("Please fill all fields correctly");
            return;
        }

        this.products.push({
            id: Date.now(),
            name,
            category,
            quantity,
            price
        });

        this.save();
        this.clearForm();
    }

    getStockStatus(qty) {
        if (qty === 0) {
            return `<span class="out-stock">Out of Stock</span>`;
        } else if (qty <= 5) {
            return `<span class="low-stock">Low Stock</span>`;
        } else {
            return `<span class="in-stock">In Stock</span>`;
        }
    }

    displayProducts(list = this.products) {
        tableBody.innerHTML = "";
        let total = 0;

        list.forEach(p => {
            total += p.quantity * p.price;

            tableBody.innerHTML += `
                <tr>
                    <td>${p.name}</td>
                    <td>${p.category}</td>
                    <td>${p.quantity}</td>
                    <td>₦${p.price}</td>
                    <td>${this.getStockStatus(p.quantity)}</td>
                    <td>
                        <button class="primary" onclick="inventory.editProduct(${p.id})">Edit</button>
                        <button class="danger" onclick="inventory.deleteProduct(${p.id})">Delete</button>
                    </td>
                </tr>
            `;
        });

        totalValue.innerText = "Total Inventory Value: ₦" + total;
    }

    editProduct(id) {
        const p = this.products.find(p => p.id === id);

        const name = prompt("Product name:", p.name);
        const category = prompt("Category:", p.category);
        const quantity = prompt("Quantity remaining:", p.quantity);
        const price = prompt("Price:", p.price);

        if (name && category && quantity >= 0 && price) {
            p.name = name;
            p.category = category;
            p.quantity = Number(quantity);
            p.price = Number(price);
            this.save();
        }
    }

    deleteProduct(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.save();
    }

    searchProduct() {
        const keyword = search.value.toLowerCase();
        const filtered = this.products.filter(p =>
            p.name.toLowerCase().includes(keyword)
        );
        this.displayProducts(filtered);
    }

    clearAll() {
        if (confirm("Delete all inventory records?")) {
            this.products = [];
            this.save();
        }
    }

    save() {
        localStorage.setItem("products", JSON.stringify(this.products));
        this.displayProducts();
    }

    clearForm() {
        nameInput.value = "";
        categoryInput.value = "";
        quantityInput.value = "";
        priceInput.value = "";
    }
}

/* DOM */
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const tableBody = document.getElementById("tableBody");
const totalValue = document.getElementById("totalValue");
const search = document.getElementById("search");

const inventory = new InventoryManagementSystem();
