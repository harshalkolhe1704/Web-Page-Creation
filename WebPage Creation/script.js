fetch("data.json")
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("cards-container");

        data.forEach(item => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <p><strong>Price:</strong> ${item.price}</p>
                <button onclick="enroll('${item.title}')">Enroll</button>
            `;

            container.appendChild(card);
        });
    })
    .catch(error => console.error("Error loading data:", error));

function enroll(courseName) {
    alert(`You have selected: ${courseName}`);
}
