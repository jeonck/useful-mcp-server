// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Add animation when cards come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply animation to server cards
document.querySelectorAll('.server-card').forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    observer.observe(card);
});

// Toggle example code visibility (optional enhancement)
document.querySelectorAll('.example').forEach(example => {
    const button = document.createElement('button');
    button.textContent = 'Show/Hide Example';
    button.classList.add('toggle-btn');
    button.style.marginTop = '10px';
    button.style.padding = '5px 10px';
    button.style.fontSize = '0.9rem';
    button.style.cursor = 'pointer';
    
    const preElement = example.querySelector('pre');
    if (preElement) {
        preElement.style.display = 'block';
        
        button.addEventListener('click', () => {
            if (preElement.style.display === 'none') {
                preElement.style.display = 'block';
                button.textContent = 'Show/Hide Example';
            } else {
                preElement.style.display = 'none';
                button.textContent = 'Show/Hide Example';
            }
        });
        
        example.appendChild(button);
    }
});

// Add a simple animation to the header on load
window.addEventListener('load', () => {
    const header = document.querySelector('header');
    header.style.opacity = 0;
    header.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        header.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        header.style.opacity = 1;
        header.style.transform = 'translateY(0)';
    }, 100);
});