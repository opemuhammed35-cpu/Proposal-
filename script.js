class InventoryManagementSystem {
    constructor() {
        this.products = JSON.parse(localStorage.getItem("products")) || [];
        this.displayProducts();
    }

    addProduct() {
        const name = document.getElementById("name").value;
        const category = document.getElementById("category").value;
        const quantity = document.getElementById("quantity").value;
        const price = document.getElementById("price").value;

        if (!name || !category || !quantity || !price) {
            alert("Please fill all fields");
            return;
        }

        const product = {
            id: Date.now(),
            name,
            category,
            quantity: Number(quantity),
            price: Number(price)
        };

        this.products.push(product);
        this.save();
        this.clearForm();
    }

    displayProducts(filtered = this.products) {
        const table = document.getElementById("tableBody");
        table.innerHTML = "";

        let total = 0;

        filtered.forEach(p => {
            const status = p.quantity < 5 ? "Low Stock" : "In Stock";
            const statusClass = p.quantity < 5 ? "low" : "good";
            total += p.quantity * p.price;

            table.innerHTML += `
                <tr>
                    <td>${p.name}</td>
                    <td>${p.category}</td>
                    <td>${p.quantity}</td>
                    <td>${p.price}</td>
                    <td class="${statusClass}">${status}</td>
                    <td>
                        <button onclick="inventory.editProduct(${p.id})">Edit</button>
                        <button onclick="inventory.deleteProduct(${p.id})">Delete</button>
                    </td>
                </tr>
            `;
        });

        document.getElementById("totalValue").innerText =
            "Total Inventory Value: ₦" + total;
    }

    deleteProduct(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.save();
    }

    editProduct(id) {
        const product = this.products.find(p => p.id === id);

        const name = prompt("Product name:", product.name);
        const category = prompt("Category:", product.category);
        const quantity = prompt("Quantity:", product.quantity);
        const price = prompt("Price:", product.price);

        if (name && category && quantity && price) {
            product.name = name;
            product.category = category;
            product.quantity = Number(quantity);
            product.price = Number(price);
            this.save();
        }
    }

    searchProduct() {
        const keyword = document.getElementById("search").value.toLowerCase();
        const filtered = this.products.filter(p =>
            p.name.toLowerCase().includes(keyword)
        );
        this.displayProducts(filtered);
    }

    clearAll() {
        if (confirm("Are you sure you want to delete all products?")) {
            this.products = [];
            this.save();
        }
    }

    save() {
        localStorage.setItem("products", JSON.stringify(this.products));
        this.displayProducts();
    }

    clearForm() {
        document.getElementById("name").value = "";
        document.getElementById("category").value = "";
        document.getElementById("quantity").value = "";
        document.getElementById("price").value = "";
    }
}

const inventory = new InventoryManagementSystem();
