// Authentication utility functions
const Auth = {
    // Check if user is logged in
    isLoggedIn() {
        return localStorage.getItem('isLoggedIn') === 'true';
    },
    
    // Get current user data
    getCurrentUser() {
        const userData = localStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },
    
    // Check if user has specific role
    hasRole(role) {
        const user = this.getCurrentUser();
        return user && user.role === role;
    },
    
    // Login user
    login(userData) {
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
    },
    
    // Logout user
    logout() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
    },
    
    // Redirect based on role
    redirectByRole() {
        const user = this.getCurrentUser();
        if (!user) {
            window.location.href = 'login.html';
            return;
        }
        
        if (user.role === 'admin') {
            window.location.href = 'admin-dashboard.html';
        } else {
            window.location.href = 'student-dashboard.html';
        }
    },
    
    // Protect page by role
    requireRole(requiredRole, redirectUrl = 'login.html') {
        if (!this.isLoggedIn() || !this.hasRole(requiredRole)) {
            alert(`Please login as a ${requiredRole === 'admin' ? 'instructor' : 'student'} to access this page`);
            window.location.href = redirectUrl;
            return false;
        }
        return true;
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Auth;
}