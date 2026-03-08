const userList = document.getElementById("userList");
const userDetails = document.getElementById("userDetails");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const reloadBtn = document.getElementById("reloadBtn");

let usersData = [];

// TAsk_1 and Task_3 and Task_4
function fetchUsers() {
  loading.style.display = "block";
  userList.innerHTML = "";
  userDetails.innerHTML = "";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
      usersData = data;
      displayUsers(usersData);
      loading.style.display = "none";
    })
    .catch((error) => {
      loading.textContent = "Failed to fetch data";
      console.error(error);
    });
}
// Task_2
function displayUsers(users) {
  userList.innerHTML = "";
  users.forEach((user) => {
    const li = document.createElement("li");
    li.textContent = user.name;
    li.addEventListener("click", () => showDetails(user));
    userList.appendChild(li);
  });
}
function showDetails(user) {
  userDetails.innerHTML = `
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Phone:</strong> ${user.phone}</p>
    <p><strong>Website:</strong> ${user.website}</p>
  `;
}

// Task_5
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = usersData.filter((user) =>
    user.name.toLowerCase().includes(query)
  );
  displayUsers(filtered);
});

// TAsk_6
reloadBtn.addEventListener("click", fetchUsers);

// ------------------------
// Initial Fetch on Load
// ------------------------
fetchUsers();