class InventorySalesSystem {
    constructor() {
        this.products = JSON.parse(localStorage.getItem("products")) || [];
        this.sales = JSON.parse(localStorage.getItem("sales")) || [];
        this.displayInventory();
        this.displaySales();
    }

    addProduct() {
        const name = nameInput.value;
        const category = categoryInput.value;
        const quantity = Number(quantityInput.value);
        const price = Number(priceInput.value);

        if (!name || !category || quantity < 0 || !price) {
            alert("Fill all fields correctly");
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

    getStatus(qty) {
        if (qty === 0) return `<span class="out-stock">Out of Stock</span>`;
        if (qty <= 5) return `<span class="low-stock">Low Stock</span>`;
        return `<span class="in-stock">In Stock</span>`;
    }

    displayInventory(list = this.products) {
        inventoryBody.innerHTML = "";

        list.forEach(p => {
            inventoryBody.innerHTML += `
                <tr>
                    <td>${p.name}</td>
                    <td>${p.category}</td>
                    <td>${p.quantity}</td>
                    <td>₦${p.price}</td>
                    <td>${this.getStatus(p.quantity)}</td>
                    <td>
                        <button class="primary" onclick="system.sellProduct(${p.id})">Sell</button>
                    </td>
                    <td>
                        <button class="danger" onclick="system.deleteProduct(${p.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    }

    sellProduct(id) {
        const product = this.products.find(p => p.id === id);

        if (product.quantity === 0) {
            alert("Product out of stock");
            return;
        }

        const qtySold = Number(prompt("Quantity to sell:"));

        if (!qtySold || qtySold <= 0 || qtySold > product.quantity) {
            alert("Invalid quantity");
            return;
        }

        product.quantity -= qtySold;

        this.sales.push({
            product: product.name,
            quantity: qtySold,
            total: qtySold * product.price,
            date: new Date().toLocaleDateString()
        });

        this.save();
    }

    displaySales() {
        salesBody.innerHTML = "";
        let total = 0;
        const today = new Date().toLocaleDateString();

        this.sales.forEach(s => {
            if (s.date === today) {
                total += s.total;
                salesBody.innerHTML += `
                    <tr>
                        <td>${s.product}</td>
                        <td>${s.quantity}</td>
                        <td>₦${s.total}</td>
                        <td>${s.date}</td>
                    </tr>
                `;
            }
        });

        dailyTotal.innerText = "Total Sales Today: ₦" + total;
    }

    deleteProduct(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.save();
    }

    searchProduct() {
        const key = search.value.toLowerCase();
        const filtered = this.products.filter(p =>
            p.name.toLowerCase().includes(key)
        );
        this.displayInventory(filtered);
    }

    clearAll() {
        if (confirm("Clear all inventory?")) {
            this.products = [];
            this.save();
        }
    }

    save() {
        localStorage.setItem("products", JSON.stringify(this.products));
        localStorage.setItem("sales", JSON.stringify(this.sales));
        this.displayInventory();
        this.displaySales();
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
const inventoryBody = document.getElementById("inventoryBody");
const salesBody = document.getElementById("salesBody");
const dailyTotal = document.getElementById("dailyTotal");
const search = document.getElementById("search");

const system = new InventorySalesSystem();
