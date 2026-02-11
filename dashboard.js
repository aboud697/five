// Vérifier si l'utilisateur est connecté
const currentUser = localStorage.getItem('currentUser');
const userInfo = JSON.parse(localStorage.getItem('userInfo'));

if (!currentUser || !userInfo) {
    // Rediriger vers la page de connexion si pas connecté
    window.location.href = 'index.html';
} else {
    // Afficher les informations de l'utilisateur
    document.getElementById('userUsername').textContent = currentUser;
    document.getElementById('userLastName').textContent = userInfo.lastName;
    document.getElementById('userFirstName').textContent = userInfo.firstName;
    document.getElementById('userAge').textContent = userInfo.age;
    document.getElementById('userOrigin').textContent = userInfo.origin;
}

// Gestion de la déconnexion
document.getElementById('logoutBtn').addEventListener('click', function() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userInfo');
    window.location.href = 'index.html';
});
