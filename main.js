// التمرير السلس عند الضغط على الروابط
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// معالجة إرسال النموذج (Contact Form)
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // هنا يمكنك إضافة كود لإرسال البيانات للخادم
        alert('شكراً لتواصلك معنا! سيقوم فريق FAMCO بالرد عليك قريباً.');
        contactForm.reset();
    });
}

// تغيير خلفية الـ Navbar عند التمرير
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#eee';
    } else {
        navbar.style.background = '#fff';
    }
});