
// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else {
        // Default to light theme
        html.setAttribute('data-theme', 'light');
    }
    
    // Update toggle position based on current theme
    updateTogglePosition();
    
    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        updateTogglePosition();
    });
    
    // Update the toggle position based on current theme
    function updateTogglePosition() {
        const currentTheme = html.getAttribute('data-theme');
        const toggleBall = document.querySelector('.toggle-ball');
        
        if (currentTheme === 'dark') {
            toggleBall.style.left = 'calc(100% - 26px)';
        } else {
            toggleBall.style.left = '4px';
        }
    }
    
    // Detect system preference and set initial theme
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // If no theme is saved in localStorage, use system preference
    if (!savedTheme && prefersDarkScheme.matches) {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateTogglePosition();
    }
    
    // Listen for system theme changes
    prefersDarkScheme.addEventListener('change', e => {
        const newTheme = e.matches ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateTogglePosition();
    });
});