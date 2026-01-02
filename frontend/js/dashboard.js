// Student Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    requireAuth();
    
    // Load user videos
    loadUserVideos();
    
    // Setup category filters
    setupCategoryFilters();
});

// Mock video data (in real app, this would come from API)
const mockVideos = [
    {
        id: 1,
        title: "Advanced Hip Hop Choreography",
        category: "hiphop",
        thumbnail: "../assets/thumb1.jpg",
        videoUrl: "../assets/video1.mp4",
        description: "Learn advanced hip hop moves and combinations",
        duration: "15:30"
    },
    {
        id: 2,
        title: "Ballet Technique Masterclass",
        category: "ballet",
        thumbnail: "../assets/thumb2.jpg",
        videoUrl: "../assets/video2.mp4",
        description: "Perfect your ballet technique with professional guidance",
        duration: "22:15"
    },
    {
        id: 3,
        title: "Contemporary Flow Sequence",
        category: "contemporary",
        thumbnail: "../assets/thumb3.jpg",
        videoUrl: "../assets/video3.mp4",
        description: "Expressive contemporary dance sequences",
        duration: "18:45"
    },
    {
        id: 4,
        title: "Hip Hop Battle Moves",
        category: "hiphop",
        thumbnail: "../assets/thumb4.jpg",
        videoUrl: "../assets/video4.mp4",
        description: "Battle-ready hip hop moves and techniques",
        duration: "12:20"
    }
];

// Load and display user videos
function loadUserVideos(category = 'all') {
    const videoGrid = document.getElementById('videoGrid');
    
    // Filter videos by category
    const filteredVideos = category === 'all' 
        ? mockVideos 
        : mockVideos.filter(video => video.category === category);
    
    // Generate video cards HTML
    const videosHTML = filteredVideos.map(video => `
        <div class="video-card" data-category="${video.category}">
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='">
                <div class="play-overlay" onclick="playVideo('${video.videoUrl}', '${video.title}')">
                    <div class="play-button">▶</div>
                </div>
                <span class="duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
                <span class="category-tag">${video.category.toUpperCase()}</span>
            </div>
        </div>
    `).join('');
    
    videoGrid.innerHTML = videosHTML;
}

// Setup category filter buttons
function setupCategoryFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get selected category
            const category = this.getAttribute('data-category');
            
            // Load videos for selected category
            loadUserVideos(category);
        });
    });
}

// Play video function
function playVideo(videoUrl, title) {
    // Create modal for video player
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <span class="close-modal" onclick="closeVideoModal()">&times;</span>
            </div>
            <div class="modal-body">
                <video controls autoplay width="100%">
                    <source src="${videoUrl}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .video-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        .modal-content {
            background: white;
            border-radius: 10px;
            width: 90%;
            max-width: 800px;
            max-height: 90%;
            overflow: hidden;
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border-bottom: 1px solid #eee;
        }
        .close-modal {
            font-size: 2rem;
            cursor: pointer;
            color: #999;
        }
        .modal-body {
            padding: 1rem;
        }
        .video-thumbnail {
            position: relative;
            overflow: hidden;
            border-radius: 5px;
        }
        .video-thumbnail img {
            width: 100%;
            height: 200px;
            object-fit: cover;
        }
        .play-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.3s;
        }
        .video-thumbnail:hover .play-overlay {
            opacity: 1;
        }
        .play-button {
            width: 60px;
            height: 60px;
            background: #e74c3c;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.5rem;
        }
        .duration {
            position: absolute;
            bottom: 10px;
            right: 10px;
            background: rgba(0,0,0,0.7);
            color: white;
            padding: 0.2rem 0.5rem;
            border-radius: 3px;
            font-size: 0.8rem;
        }
        .video-info {
            padding: 1rem;
        }
        .video-info h3 {
            margin-bottom: 0.5rem;
            color: #2c3e50;
        }
        .video-info p {
            color: #666;
            margin-bottom: 0.5rem;
        }
        .category-tag {
            background: #e74c3c;
            color: white;
            padding: 0.2rem 0.5rem;
            border-radius: 3px;
            font-size: 0.8rem;
        }
    `;
    document.head.appendChild(style);
}

// Close video modal
function closeVideoModal() {
    const modal = document.querySelector('.video-modal');
    if (modal) {
        modal.remove();
    }
}