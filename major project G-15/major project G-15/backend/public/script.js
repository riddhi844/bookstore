document.addEventListener("DOMContentLoaded", async function () {
  const authButton = document.getElementById("auth-button");

  try {
    const response = await fetch("/api/profile/me", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`, // Use the token from localStorage or cookies
      },
    });

    if (response.ok) {
      const user = await response.json();
      // If user is logged in, show profile picture
      authButton.innerHTML = `
        <a href="/profile.html" title="Profile">
          <img src="${user.profilePicture || 'images/default-profile.jpg'}" alt="Profile" class="profile-img" />
        </a>`;
    } else {
      // If not logged in, show the Login button
      authButton.innerHTML = `
        <a href="login-page.html">
          <button class="login-btn1" title="Login">Login</button>
        </a>`;
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
    authButton.innerHTML = `
      <a href="login-page.html">
        <button class="login-btn1" title="Login">Login</button>
      </a>`;
  }
});
