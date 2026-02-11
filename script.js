// Base de données des utilisateurs
const users = {
    'killian': {
        password: 'kikidebondy',
        lastName: 'Killian',
        firstName: 'Cholet',
        age: 16,
        origin: 'France'
    },
    'Scrapyzz': {
        password: 'kaka123',
        lastName: 'Kais',
        firstName: 'Nguyen',
        age: 16,
        origin: 'Espagne,France,Algerie'
    },
    'Idriss': {
        password: 'idriss69',
        lastName: 'Idriss',
        firstName: 'Jaouad',
        age: 15,
        origin: 'France,Tunisie'
    },
    'Shemsi': {
        password: 'thenoob69',
        lastName: 'Sasi',
        firstName: 'Shemsi',
        age: 15,
        origin: 'France,Algerie'
    },
    'Aboud': {
        password: 'bouboud',
        lastName: 'Abdallah',
        firstName: 'Jaouad',
        age: 16,
        origin: 'France,Tunisie'
    },
    'Ethan': {
        password: 'tatan',
        lastName: 'Ethan',
        firstName: 'Gardechaux',
        age: 15,
        origin: 'Allemagne,France'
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
