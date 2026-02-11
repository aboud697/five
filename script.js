// Base de données des utilisateurs
const users = {
    'martin123': {
        password: 'password123',
        lastName: 'Martin',
        firstName: 'Jean',
        age: 28,
        origin: 'France'
    },
    'garcia456': {
        password: 'secret456',
        lastName: 'Garcia',
        firstName: 'Maria',
        age: 34,
        origin: 'Espagne'
    },
    'mueller789': {
        password: 'pass789',
        lastName: 'Müller',
        firstName: 'Hans',
        age: 42,
        origin: 'Allemagne'
    },
    'dubois321': {
        password: 'mdp321',
        lastName: 'Dubois',
        firstName: 'Sophie',
        age: 25,
        origin: 'Belgique'
    },
    'rossi654': {
        password: 'ciao654',
        lastName: 'Rossi',
        firstName: 'Marco',
        age: 31,
        origin: 'Italie'
    },
    'smith987': {
        password: 'hello987',
        lastName: 'Smith',
        firstName: 'Emily',
        age: 29,
        origin: 'Angleterre'
    }
};

// Gestion du formulaire de connexion
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    
    // Vérification des identifiants
    if (users[username] && users[username].password === password) {
        // Connexion réussie
        localStorage.setItem('currentUser', username);
        localStorage.setItem('userInfo', JSON.stringify(users[username]));
        window.location.href = 'dashboard.html';
    } else {
        // Erreur de connexion
        errorMessage.textContent = 'Identifiant ou mot de passe incorrect';
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    }
});

// Effacer le message d'erreur quand l'utilisateur tape
document.getElementById('username').addEventListener('input', function() {
    document.getElementById('error-message').textContent = '';
});

document.getElementById('password').addEventListener('input', function() {
    document.getElementById('error-message').textContent = '';
});
