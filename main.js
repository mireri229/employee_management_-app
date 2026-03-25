// SAVE DATA
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  let contact = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    department: document.getElementById("department").value,
    position: document.getElementById("position").value
  };

  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));

  alert("Saved!");
  window.location.href = "view-contacts.html";
});

// DISPLAY DATA
function loadContacts() {
  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  let table = document.getElementById("tableBody");

  contacts.forEach((c, index) => {
    let row = `
      <tr>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td>${c.department}</td>
        <td>
          <button onclick="deleteContact(${index})">Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function deleteContact(index) {
  if (confirm("Are you sure you want to delete?")) {
    let contacts = JSON.parse(localStorage.getItem("contacts"));
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    location.reload();
  }
}

loadContacts();
