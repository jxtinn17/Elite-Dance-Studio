// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Subscription button functionality
document.querySelectorAll('.subscribe-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Redirecting to payment page...');
        // In a real app, this would redirect to a payment processor
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 62, 80, 0.95)';
    } else {
        navbar.style.background = '#2c3e50';
    }
});

// Video play tracking (basic analytics)
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('play', function() {
        console.log('Video started:', this.closest('.video-card').querySelector('h3').textContent);
    });
});

// Global video player function
function playVideo(videoId) {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 1000; display: flex; align-items: center; justify-content: center;">
            <div style="background: black; border-radius: 10px; max-width: 90%; max-height: 90%; position: relative;">
                <button onclick="this.closest('div').remove()" style="position: absolute; top: 10px; right: 10px; background: rgba(255,255,255,0.8); border: none; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; z-index: 1001;">×</button>
                <video controls autoplay style="width: 100%; height: auto; max-height: 80vh; border-radius: 10px;">
                    <source src="http://localhost:5000/api/videos/${videoId}/stream" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    console.log('Playing video:', videoId);
}