document.addEventListener("DOMContentLoaded", function () {

    const loader = document.getElementById("loader");
    const tableContainer = document.getElementById("tableContainer");
    const tableBody = document.getElementById("userTableBody");
    const errorMessage = document.getElementById("errorMessage");

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch data. Status: " + response.status);
            }
            return response.json();
        })
        .then(data => {

            loader.style.display = "none";
            tableContainer.classList.remove("d-none");

            data.forEach(user => {
                const row = `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.name}</td>
                        <td>${user.username}</td>
                        <td>${user.email}</td>
                        <td>${user.phone}</td>
                        <td>${user.website}</td>
                        <td>${user.company.name}</td>
                        <td>${user.address.city}</td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        })
        .catch(error => {
            loader.style.display = "none";
            errorMessage.classList.remove("d-none");
            errorMessage.innerText = "Error: " + error.message;
        });

});