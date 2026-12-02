// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"
const userListEl = document.querySelector(".user-list")

async function main() {
  const users = await fetch ("https://jsonplaceholder.typicode.com/users");
  const usersData = await users.json();
  ;
console.log(usersData);
 userListEl.innerHTML = usersData.map((user) => userHTML(user)).join("");

}

main(); 
function showUserPosts(id) {
  localStorage.setItem ("id", id)
  window.open(`${window.location.origin}/user.html`, "_blank", "noopener,noreferrer");
} 
 
function userHTML(user) {
  return  ` <div class="user-card" onClick=" showUserPosts(${user.id})"> 
            <div class="user-card__container">
              <h3>${user.name}</h3>
                <p><b>${user.email}:</b> </p>
                <p><b>${user.phone}:</b> </p>
                <p><b>${user.website}:</b> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
            </div>
          </div>`
}