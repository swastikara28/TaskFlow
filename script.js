function login() {
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  if (user === 'admin' && pass === 'password123') {
    localStorage.setItem('loggedInUser', user);
    window.location.href = 'dashboard.html';
  } else {
    alert('Invalid credentials. Try admin / password123');
  }
}

function checkLogin() {
  const user = localStorage.getItem('loggedInUser');
  if (!user) {
    window.location.href = 'index.html';
  } else {
    const userDisplay = document.getElementById('userDisplay');
    if (userDisplay) userDisplay.textContent = user;
  }
}

function logout() {
  localStorage.removeItem('loggedInUser');
  window.location.href = 'index.html';
}
