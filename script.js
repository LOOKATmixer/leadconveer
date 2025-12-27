var o = "padding: 10px; color: #fff; background-color: #ff2c2c;",
    b = "padding: 20px 0; color: #fff; background-color: rgba(255, 255, 255 0);",
    a = "padding: 10px 0; color: #fff; background-color: rgba(255, 255, 255 0);",
    c = "padding: 20px; color: #fff; background-color: #000;";



// девятая строка
console.log("%cDeveloped by", a), console.log("%c@mynumbernine", o), console.log("%chttps://t.me/mynumbernine/", b);

// Update copyright year
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});