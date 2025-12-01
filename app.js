// Simple JS form Login/Register Toggle, Dark Mode, and Form Validation

(function () {
    const container = document.getElementById('authContainer');
    const loginBox = document.getElementById('loginBox');
    const registerBox = document.getElementById('registerBox');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const quickSwitch = document.getElementById('quickSwitch');
    const darkToggle = document.getElementById('darkToggle');

    // Toggle between Login and Register views
    function openRegister() {
        loginBox.style.display = 'none';
        registerBox.style.display = 'block';
        quickSwitch.textContent = 'Login';
        quickSwitch.classList.add('light');
    }
    function openLogin() {
        registerBox.style.display = 'none';
        loginBox.style.display = 'block';
        quickSwitch.textContent = 'Register';
        quickSwitch.classList.remove('light');
    }

    showRegister.addEventListener('click', function (e) { e.preventDefault(); openRegister(); });
    showLogin.addEventListener('click', function (e) { e.preventDefault(); openLogin(); });
    quickSwitch.addEventListener('click', function () {
        if (loginBox.style.display === 'none') openLogin(); else openRegister();
    });

    // DARK MODE: toggle a class on root
    function setDark(enabled) {
        if (enabled) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
        darkToggle.setAttribute('aria-pressed', enabled);
        darkToggle.innerHTML = enabled ? '<i class="fa-regular fa-sun"></i>' : '<i class="fa-regular fa-moon"></i>';
        try { localStorage.setItem('prefDark', enabled ? '1' : '0'); } catch (e) { }
    }
    try { var pref = localStorage.getItem('prefDark'); if (pref === '1') setDark(true); } catch (e) { }
    darkToggle.addEventListener('click', function () { setDark(!document.documentElement.classList.contains('dark')); });

    // Validation helpers
    function showError(input, message) {
        input.classList.add('invalid');
        const box = document.querySelector('[data-for="' + input.id + '"]');
        if (box) box.textContent = message;
    }
    function clearError(input) {
        input.classList.remove('invalid');
        const box = document.querySelector('[data-for="' + input.id + '"]');
        if (box) box.textContent = '';
    }
    function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) }

    // LOGIN form submit
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail');
        const pass = document.getElementById('loginPass');
        clearError(email); clearError(pass);
        let ok = true;
        if (!isEmail(email.value.trim())) { showError(email, 'Please enter a valid email'); ok = false; }
        if (pass.value.trim().length < 6) { showError(pass, 'Password must be at least 6 characters'); ok = false; }
        if (!ok) return;
        document.getElementById('loginSuccess').style.display = 'block';
        setTimeout(() => document.getElementById('loginSuccess').style.display = 'none', 2500);
    });

    // REGISTER form submit
    document.getElementById('registerForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('regName');
        const email = document.getElementById('regEmail');
        const pass = document.getElementById('regPass');
        clearError(name); clearError(email); clearError(pass);
        let ok = true;
        if (name.value.trim().length < 2) { showError(name, 'Please enter your name'); ok = false; }
        if (!isEmail(email.value.trim())) { showError(email, 'Please enter a valid email'); ok = false; }
        if (pass.value.trim().length < 6) { showError(pass, 'Password must be at least 6 characters'); ok = false; }
        if (!ok) return;
        document.getElementById('regSuccess').style.display = 'block';
        setTimeout(() => document.getElementById('regSuccess').style.display = 'none', 3000);
        this.reset();
    });

    // Remove error highlight on input
    document.querySelectorAll('.input').forEach(input => {
        input.addEventListener('input', () => clearError(input));
    });

    // Panel buttons
    document.getElementById('panelAction').addEventListener('click', function () { openRegister(); document.getElementById('regName').focus(); });
    document.getElementById('panelSecondary').addEventListener('click', function () { alert('Demo Learn action — replace with real link.') });

    // Initialize default view
    openLogin();
})();
