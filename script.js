// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Section navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    // Prayer request submission
    document.getElementById('submitPrayer').addEventListener('click', function() {
        const prayerRequest = document.getElementById('prayerRequest').value;
        const alert = document.getElementById('prayerAlert');
        
        if (prayerRequest.trim() === '') {
            alert.className = 'alert error';
            alert.textContent = 'Please enter your prayer request.';
            return;
        }
        
        // Add new prayer request
        const prayerRequests = document.getElementById('prayerRequests');
        const newRequest = document.createElement('div');
        newRequest.className = 'sharing-item';
        newRequest.innerHTML = `
            <div class="sharing-item-header heart">
                <i class="fas fa-heart"></i>
                <h4>Prayer Request</h4>
            </div>
            <p>${prayerRequest}</p>
            <div class="sharing-item-meta">
                <i class="fas fa-user"></i> Church Member • 
                <i class="far fa-calendar"></i> ${new Date().toLocaleDateString()}
            </div>
        `;
        
        prayerRequests.insertBefore(newRequest, prayerRequests.firstChild);
        
        // Show success message
        alert.className = 'alert success';
        alert.textContent = 'Thank you for sharing your prayer request.';
        document.getElementById('prayerRequest').value = '';
        
        // Hide alert after 3 seconds
        setTimeout(() => {
            alert.className = 'alert';
        }, 3000);
    });

    // Testimony submission
    document.getElementById('submitTestimony').addEventListener('click', function() {
        const name = document.getElementById('testimonyName').value;
        const content = document.getElementById('testimonyContent').value;
        const alert = document.getElementById('testimonyAlert');
        
        if (name.trim() === '' || content.trim() === '') {
            alert.className = 'alert error';
            alert.textContent = 'Please enter both your name and testimony.';
            return;
        }
        
        // Add new testimony
        const testimonies = document.getElementById('testimonies');
        const newTestimony = document.createElement('div');
        newTestimony.className = 'sharing-item';
        newTestimony.innerHTML = `
            <div class="sharing-item-header star">
                <i class="fas fa-star"></i>
                <h4>Testimony</h4>
            </div>
            <p>${content}</p>
            <div class="sharing-item-meta">
                <i class="fas fa-user"></i> ${name} • 
                <i class="far fa-calendar"></i> ${new Date().toLocaleDateString()}
            </div>
        `;
        
        testimonies.insertBefore(newTestimony, testimonies.firstChild);
        
        // Show success message
        alert.className = 'alert success';
        alert.textContent = 'Thank you for sharing your testimony.';
        document.getElementById('testimonyName').value = '';
        document.getElementById('testimonyContent').value = '';
        
        // Hide alert after 3 seconds
        setTimeout(() => {
            alert.className = 'alert';
        }, 3000);
    });

    // Registration form submission
    document.getElementById('registrationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const alert = document.getElementById('registerAlert');
        
        // Show success message
        alert.className = 'alert success';
        alert.textContent = 'Thank you for registering! We will contact you soon.';
        
        // Reset form
        this.reset();
        
        // Hide alert after 3 seconds
        setTimeout(() => {
            alert.className = 'alert';
        }, 3000);
    });
});