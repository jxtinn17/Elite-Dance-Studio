// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check admin authentication
    requireAdmin();
    
    // Load admin data
    loadAdminVideos();
    loadUserStats();
    loadUserList();
});

// Mock data for admin dashboard
const mockAdminVideos = [
    {
        id: 1,
        title: "Advanced Hip Hop Choreography",
        category: "hiphop",
        isDemo: false,
        uploadDate: "2024-01-15",
        views: 245
    },
    {
        id: 2,
        title: "Ballet Technique Masterclass",
        category: "ballet",
        isDemo: false,
        uploadDate: "2024-01-10",
        views: 189
    },
    {
        id: 3,
        title: "Hip Hop Basics Demo",
        category: "hiphop",
        isDemo: true,
        uploadDate: "2024-01-05",
        views: 567
    }
];

const mockUsers = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        subscriptionStatus: "Active",
        joinDate: "2024-01-01"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        subscriptionStatus: "Expired",
        joinDate: "2023-12-15"
    }
];

// Load admin videos
function loadAdminVideos() {
    const videoList = document.getElementById('adminVideoList');
    
    const videosHTML = mockAdminVideos.map(video => `
        <div class="admin-video-item">
            <div class="video-details">
                <h4>${video.title}</h4>
                <p>Category: ${video.category} | Views: ${video.views} | ${video.isDemo ? 'Demo' : 'Premium'}</p>
                <small>Uploaded: ${video.uploadDate}</small>
            </div>
            <div class="video-actions">
                <button onclick="editVideo(${video.id})" class="edit-btn">Edit</button>
                <button onclick="deleteVideo(${video.id})" class="delete-btn">Delete</button>
            </div>
        </div>
    `).join('');
    
    videoList.innerHTML = videosHTML;
}

// Load user statistics
function loadUserStats() {
    const totalUsers = mockUsers.length;
    const activeSubscriptions = mockUsers.filter(user => user.subscriptionStatus === 'Active').length;
    
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('activeSubscriptions').textContent = activeSubscriptions;
}

// Load user list
function loadUserList() {
    const userList = document.getElementById('userList');
    
    const usersHTML = mockUsers.map(user => `
        <div class="user-item">
            <div class="user-details">
                <h4>${user.name}</h4>
                <p>${user.email}</p>
                <small>Joined: ${user.joinDate}</small>
            </div>
            <div class="user-status">
                <span class="status-badge ${user.subscriptionStatus.toLowerCase()}">${user.subscriptionStatus}</span>
            </div>
            <div class="user-actions">
                <button onclick="viewUser(${user.id})" class="view-btn">View</button>
                <button onclick="toggleSubscription(${user.id})" class="toggle-btn">Toggle Sub</button>
            </div>
        </div>
    `).join('');
    
    userList.innerHTML = usersHTML;
}

// Show upload form
function showUploadForm() {
    document.getElementById('uploadForm').style.display = 'block';
}

// Hide upload form
function hideUploadForm() {
    document.getElementById('uploadForm').style.display = 'none';
    document.getElementById('videoUploadForm').reset();
}

// Handle video upload
document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('videoUploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const videoData = {
                title: formData.get('title') || this.querySelector('input[type="text"]').value,
                description: formData.get('description') || this.querySelector('textarea').value,
                category: formData.get('category') || this.querySelector('select').value,
                file: formData.get('file') || this.querySelector('input[type="file"]').files[0],
                isDemo: this.querySelector('input[type="checkbox"]').checked
            };
            
            // Simulate upload
            if (videoData.title && videoData.description && videoData.category && videoData.file) {
                alert('Video uploaded successfully!');
                hideUploadForm();
                loadAdminVideos(); // Refresh video list
            } else {
                alert('Please fill in all required fields');
            }
        });
    }
});

// Edit video function
function editVideo(videoId) {
    const video = mockAdminVideos.find(v => v.id === videoId);
    if (video) {
        // Pre-fill form with video data
        showUploadForm();
        const form = document.getElementById('videoUploadForm');
        form.querySelector('input[type="text"]').value = video.title;
        form.querySelector('textarea').value = video.description || '';
        form.querySelector('select').value = video.category;
        form.querySelector('input[type="checkbox"]').checked = video.isDemo;
    }
}

// Delete video function
function deleteVideo(videoId) {
    if (confirm('Are you sure you want to delete this video?')) {
        // Simulate deletion
        const index = mockAdminVideos.findIndex(v => v.id === videoId);
        if (index > -1) {
            mockAdminVideos.splice(index, 1);
            loadAdminVideos();
            alert('Video deleted successfully!');
        }
    }
}

// View user details
function viewUser(userId) {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
        alert(`User Details:\nName: ${user.name}\nEmail: ${user.email}\nStatus: ${user.subscriptionStatus}\nJoined: ${user.joinDate}`);
    }
}

// Toggle user subscription
function toggleSubscription(userId) {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
        user.subscriptionStatus = user.subscriptionStatus === 'Active' ? 'Expired' : 'Active';
        loadUserList();
        loadUserStats();
        alert(`Subscription ${user.subscriptionStatus.toLowerCase()} for ${user.name}`);
    }
}

// Add admin-specific styles
const adminStyles = `
    .admin-video-item, .user-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border: 1px solid #eee;
        border-radius: 5px;
        margin-bottom: 1rem;
        background: white;
    }
    
    .video-actions, .user-actions {
        display: flex;
        gap: 0.5rem;
    }
    
    .edit-btn, .view-btn {
        background: #3498db;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 3px;
        cursor: pointer;
    }
    
    .delete-btn {
        background: #e74c3c;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 3px;
        cursor: pointer;
    }
    
    .toggle-btn {
        background: #f39c12;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 3px;
        cursor: pointer;
    }
    
    .status-badge {
        padding: 0.3rem 0.8rem;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
    }
    
    .status-badge.active {
        background: #27ae60;
        color: white;
    }
    
    .status-badge.expired {
        background: #e74c3c;
        color: white;
    }
    
    .video-details h4, .user-details h4 {
        margin-bottom: 0.5rem;
        color: #2c3e50;
    }
    
    .video-details p, .user-details p {
        margin-bottom: 0.3rem;
        color: #666;
    }
    
    .video-details small, .user-details small {
        color: #999;
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = adminStyles;
document.head.appendChild(styleSheet);