function randomTakenDate() {
    let date = new Date();
    let hour = Math.floor(Math.random() * 6) + 9;
    let minute = Math.floor(Math.random() * 60);
    date.setHours(hour, minute, 0, 0);
    return date;
}

function randomReturnDate() {
    let date = new Date();
    let hour = Math.floor(Math.random() * 6) + 14;
    let minute = Math.floor(Math.random() * 60);
    date.setHours(hour, minute, 0, 0);
    return date;
}

function formatDT(dt) {
    return dt.toLocaleDateString() + " " + dt.toLocaleTimeString();
}


document.getElementById("book-container").style.display = "flex";
document.getElementById("book-container").style.flexWrap = "wrap";
document.getElementById("book-container").style.gap = "1rem";

function addBook() {
    const name = document.getElementById("input-book-name").value;
    if (!name) return alert("Please enter book name");

    const takenDate = randomTakenDate();
    const returnDate = randomReturnDate();

    let fine = 0;
    if (returnDate.getHours() > 16) {
        fine = (returnDate.getHours() - 16) * 10;
    }


    axios.post("http://localhost:3000/api/addBook", {
        name,
        takenDate,
        returnDate,
        fine
    })
    .then(res => console.log("Book saved:", res.data))
    .catch(err => console.log("DB Error:", err));

    const card = `
        <div class="card p-3 mb-3" style="width: 18rem;">
            <h5 class="card-title">Book Details</h5>
            <p><strong>Book Name:</strong> ${name}</p>
            <p><strong>Taken Date:</strong> ${formatDT(takenDate)}</p>
            <p><strong>Return Date:</strong> ${formatDT(returnDate)}</p>
            <p><strong>Current Fine:</strong> ₹${fine}</p>
            <button class="btn btn-warning" onclick="returnBook('${name}', ${fine}, '${formatDT(returnDate)}')">
                Return Book
            </button>
        </div>
    `;

    document.getElementById("book-container").insertAdjacentHTML('beforeend', card);
    document.getElementById("input-book-name").value = "";
}

function returnBook(name, fine, returnDate) {
    let card = "";

    axios.post("http://localhost:3000/api/returnBook", {
        name,
        fine,
        returnDate
    })
    .then(res => console.log("Return saved:", res.data))
    .catch(err => console.log("Error:", err));

    if (fine === 0) {
        card = `
            <div class="card p-3 mb-3" style="width: 18rem;">
                <h5 class="card-title">Return Summary</h5>
                <p>You returned <strong>${name}</strong> on ${returnDate}</p>
                <p><strong>You don’t need to pay anything.</strong></p>
            </div>
        `;
    } else {
        card = `
            <div class="card p-3 mb-3" style="width: 18rem;">
                <h5 class="card-title">Return Summary</h5>
                <p>You need to pay <strong>₹${fine}</strong> for <strong>${name}</strong>.</p>
                <button class="btn btn-primary" onclick="payFine('${name}', ${fine}, '${returnDate}')">
                    Pay Fine
                </button>
            </div>
        `;
    }

    const paymentContainer = document.getElementById("payment-container");
    paymentContainer.style.display = "flex";
    paymentContainer.style.flexWrap = "wrap";
    paymentContainer.style.gap = "1rem";

    paymentContainer.insertAdjacentHTML('beforeend', card);
}

function payFine(name, fine, returnDate) {

    axios.post("http://localhost:3000/api/payFine", {
        name,
        fine,
        returnDate
    })
    .then(res => console.log("Fine Paid Saved:", res.data))
    .catch(err => console.log("Error:", err));

    const card = `
        <div class="card p-3 mb-3 bg-success text-white" style="width: 18rem;">
            <h5 class="card-title">Payment Successful</h5>
            <p>You paid <strong>₹${fine}</strong> for <strong>${name}</strong>.</p>
            <p>Returned on: ${returnDate}</p>
        </div>
    `;

    document.getElementById("payment-container").insertAdjacentHTML('beforeend', card);
}
