// Step 1: domain - product records
// Step 2: array of five objects, ALL with the same property names
const products = [
    { name: "Ballpen", category: "School Supplies", price: 15, stock: 120 },
    { name: "Notebook", category: "School Supplies", price: 45, stock: 60 },
    { name: "Potato Chips", category: "Snacks", price: 30, stock: 40 },
    { name: "Bottled Water", category: "Drinks", price: 20, stock: 80 },
    { name: "Iced Tea", category: "Drinks", price: 25, stock: 35 }
];

let productTable = document.getElementById("productTable");
let summary = document.getElementById("summary");
let addBtn = document.getElementById("addBtn");
let editBtn = document.getElementById("editBtn");
let editWhich = document.getElementById("editWhich");

// Step 3: renderTable(list) shows every record as a row, with an empty-state message
const renderTable = (list) => {
    productTable.innerHTML = "";
    editWhich.innerHTML = "";

    if (list.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.className = "empty";
        cell.innerText = "The inventory is empty. Add a product to get started.";
        row.appendChild(cell);
        productTable.appendChild(row);
        summary.innerText = "";
        return;
    }

    for (let i = 0; i < list.length; i++) {
        const row = document.createElement("tr");

        const values = [i + 1, list[i].name, list[i].category, "₱" + list[i].price, list[i].stock];
        for (const value of values) {
            const cell = document.createElement("td");
            cell.innerText = value;
            row.appendChild(cell);
        }

        // remove button for this row
        const removeCell = document.createElement("td");
        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-btn";
        removeBtn.innerText = "Remove";
        removeBtn.addEventListener("click", () => removeProduct(i));
        removeCell.appendChild(removeBtn);
        row.appendChild(removeCell);

        productTable.appendChild(row);

        // fill the edit dropdown too
        const option = document.createElement("option");
        option.value = i;
        option.innerText = (i + 1) + ". " + list[i].name;
        editWhich.appendChild(option);
    }

    summary.innerText = "Total products: " + list.length;
};

// Step 4: Add button pushes a new record, then re-renders
addBtn.addEventListener("click", () => {
    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const priceText = document.getElementById("productPrice").value.trim();
    const stockText = document.getElementById("productStock").value.trim();

    if (name === "" || category === "" || priceText === "" || stockText === "") {
        alert("please fill in all fields");
        return;
    }

    // same property names as the other records
    products.push({
        name: name,
        category: category,
        price: Number(priceText),
        stock: Number(stockText)
    });
    console.log("Length after push: " + products.length);

    document.getElementById("productName").value = "";
    document.getElementById("productCategory").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productStock").value = "";

    renderTable(products);
});

// Step 5: Edit control changes one property of a chosen record
editBtn.addEventListener("click", () => {
    const index = Number(editWhich.value);
    const field = document.getElementById("editField").value;
    const newValue = document.getElementById("editValue").value.trim();

    if (products.length === 0) {
        alert("there is nothing to edit");
        return;
    }
    if (newValue === "") {
        alert("please type a new value");
        return;
    }

    // price and stock are numbers, so convert them
    if (field === "price" || field === "stock") {
        products[index][field] = Number(newValue);
    } else {
        products[index][field] = newValue;
    }
    console.log("Edited " + field + ": " + products[index][field]);

    document.getElementById("editValue").value = "";
    renderTable(products);
});

// Step 6: Remove control using splice(index, 1)
const removeProduct = (index) => {
    console.log("Removing: " + products[index].name);
    products.splice(index, 1); // remove ONE item only
    console.log("Length after splice: " + products.length);
    renderTable(products); // re-render so every row gets its new index
};

// first load
renderTable(products);