document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple form validation
    if (name && email && password) {
        document.getElementById('message').innerText = 'Sign up successful! Welcome, ' + name + '!';
        document.getElementById('signup-form').reset();
    } else {
        document.getElementById('message').innerText = 'Please fill in all fields.';
    }
});
