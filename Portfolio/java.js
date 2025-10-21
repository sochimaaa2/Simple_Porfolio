// ...existing code...
const contrastBtn = document.querySelector('.contrast .btn');
contrastBtn.addEventListener('click', function() {
    if (document.body.classList.contains('light-mode')) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
    } else if (document.body.classList.contains('dark-mode')) {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
    } else {
        // If neither is set, toggle based on current system preference
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.add('dark-mode');
        }
    }
});

// ...existing code...
// document.querySelectorAll('.link').forEach(link => {
//     link.addEventListener('click', function(e) {
//         e.preventDefault();
//         const targetId = this.getAttribute('href').replace('#', '');
//         document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
//         document.getElementById(targetId).classList.add('active');
//     });
// });
// ...existing code...
// ...existing code...