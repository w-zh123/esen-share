// ===== ESEN-Share Application JS (UPDATED WITH NEW COURSES) =====

// Application State Management
const AppState = {
    currentUser: null,
    currentPage: 'dashboard',
    courses: [
        // L2 S1 Courses
        {
            id: 1,
            name: 'Digital Business',
            semester: 'S1',
            year: 'L2',
            description: 'Digital transformation and e-commerce strategies',
            notes: 0,
            students: 45,
            icon: '💼'
        },
        {
            id: 2,
            name: 'Soft Skills et Culture 3',
            semester: 'S1',
            year: 'L2',
            description: 'Professional development and communication skills',
            notes: 0,
            students: 67,
            icon: '🤝'
        },
        {
            id: 3,
            name: 'Unités Optionnelles',
            semester: 'S1',
            year: 'L2',
            description: 'Choose from various optional course units',
            notes: 0,
            students: 38,
            icon: '✨'
        },
        {
            id: 4,
            name: 'Programmation Avancée 1',
            semester: 'S1',
            year: 'L2',
            description: 'Advanced programming concepts and design patterns',
            notes: 0,
            students: 52,
            icon: '💻'
        },
        {
            id: 5,
            name: 'Conception et Base de Données',
            semester: 'S1',
            year: 'L2',
            description: 'Database design and data modeling principles',
            notes: 0,
            students: 41,
            icon: '🗄️'
        },
        {
            id: 6,
            name: 'Stat et IA',
            semester: 'S1',
            year: 'L2',
            description: 'Statistics and artificial intelligence fundamentals',
            notes: 0,
            students: 28,
            icon: '📊'
        },
        
        // L2 S2 Courses
        {
            id: 7,
            name: 'Analyse de Données et Programmation Avancée 1',
            semester: 'S2',
            year: 'L2',
            description: 'Data analysis techniques with advanced programming',
            notes: 0,
            students: 55,
            icon: '📈'
        },
        {
            id: 8,
            name: 'Théorie des Graphes et Recherche Opérationnelle',
            semester: 'S2',
            year: 'L2',
            description: 'Graph theory and optimization algorithms',
            notes: 0,
            students: 42,
            icon: '🔗'
        },
        {
            id: 9,
            name: 'Ingénierie des Logiciels',
            semester: 'S2',
            year: 'L2',
            description: 'Software engineering methodologies and best practices',
            notes: 0,
            students: 60,
            icon: '🏗️'
        },
        {
            id: 10,
            name: 'Base de Données',
            semester: 'S2',
            year: 'L2',
            description: 'Database administration and advanced SQL',
            notes: 0,
            students: 48,
            icon: '💾'
        },
        {
            id: 11,
            name: 'Soft Skills et Culture 4',
            semester: 'S2',
            year: 'L2',
            description: 'Advanced professional and leadership skills',
            notes: 0,
            students: 65,
            icon: '🎯'
        },
        {
            id: 12,
            name: 'Unités Optionnelles',
            semester: 'S2',
            year: 'L2',
            description: 'Choose from various optional course units',
            notes: 0,
            students: 35,
            icon: '✨'
        },

        // ===== L3 Courses (placeholders - rename as needed) =====
        {
            id: 13,
            name: 'Sciences de la décision',
            semester: 'S1',
            year: 'L3',
            description: 'decision making skills',
            notes: 0,
            students: 0,
            icon: '📚'
        },
        {
            id: 14,
            name: 'Soft skills et culture 5',
            semester: 'S2',
            year: 'L3',
            description: 'soft skills and culture',
            notes: 0,
            students: 0,
            icon: '📘'
        }
    ],
    leaderboard: [
        { rank: 1, name: 'Ahmed Saidi', xp: 5420 },
        { rank: 2, name: 'Fatima Ben Ali', xp: 4890 },
        { rank: 3, name: 'Mehdi Khadhar', xp: 4650 },
        { rank: 4, name: 'Leila Zaidi', xp: 4200 },
        { rank: 5, name: 'Karim Dhouib', xp: 3950 }
    ],
    userProfile: {
        name: 'you',
        email: 'you@esen.tn',
        xp: 2840,
        streak: 0,
        profileCompletion: 50
    },
    favorites: [],
    courseNotes: {}
};

// ===== LOGIN PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    // Determine current page and initialize
    if (document.body.classList.contains('login-page')) {
        initLoginPage();
    } else if (document.body.classList.contains('dashboard-page')) {
        initDashboard();
    }
});

function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const socialButtons = document.querySelectorAll('.social-btn');

    // Password visibility toggle
    if (togglePassword) {
        togglePassword.addEventListener('click', function(e) {
            e.preventDefault();
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
        });
    }

    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email && password) {
                AppState.currentUser = {
                    email: email,
                    loginTime: new Date()
                };

                // Store in localStorage
                localStorage.setItem('esenUser', JSON.stringify(AppState.currentUser));

                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 500);
            }
        });
    }

    // Social login buttons
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const provider = this.getAttribute('data-provider');
            console.log(`Login with ${provider} clicked`);
        });
    });
}

// ===== DASHBOARD FUNCTIONALITY =====
function initDashboard() {
    checkUserLogin();
    initNavigation();
    initTabs();
    initFilters();
    renderCourseGrid('all', 'all');
    renderLeaderboard();
    renderProfileCard();
}

function checkUserLogin() {
    const userStr = localStorage.getItem('esenUser');
    if (!userStr) {
        window.location.href = 'index.html';
        return;
    }
    AppState.currentUser = JSON.parse(userStr);
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const tab = this.getAttribute('data-tab');
            if (tab === 'all') {
                renderCourseGrid('all', 'all');
            } else if (tab === 'favorites') {
                renderFavoriteCourses();
            }
        });
    });
}

function initFilters() {
    const yearSelect = document.getElementById('yearFilter');
    const semesterSelect = document.getElementById('semesterFilter');

    if (yearSelect) {
        yearSelect.addEventListener('change', function() {
            const year = this.value;
            const semester = semesterSelect.value;
            renderCourseGrid(year, semester);
        });
    }

    if (semesterSelect) {
        semesterSelect.addEventListener('change', function() {
            const semester = this.value;
            const year = yearSelect.value;
            renderCourseGrid(year, semester);
        });
    }
}

// ===== COURSE GRID RENDERING WITH CLICKABLE CARDS =====
function renderCourseGrid(yearFilter = 'all', semesterFilter = 'all') {
    const courseGrid = document.getElementById('courseGrid');
    if (!courseGrid) return;

    let filteredCourses = AppState.courses;

    // Apply filters
    if (yearFilter !== 'all') {
        filteredCourses = filteredCourses.filter(c => c.year === yearFilter);
    }

    if (semesterFilter !== 'all') {
        filteredCourses = filteredCourses.filter(c => c.semester === semesterFilter);
    }

    courseGrid.innerHTML = filteredCourses.map(course => `
        <div class="course-card${AppState.favorites.includes(course.id) ? ' favorite' : ''}" onclick="openCourseDetail(${course.id})" style="cursor: pointer;">
            <div class="course-image">${course.icon}</div>
            <div class="course-info">
                <div class="course-header">
                    <div class="course-name">${course.name}</div>
                    <span class="course-year">${course.year}</span>
                </div>
                <div class="course-semester">Semester ${course.semester}</div>
                <p class="course-desc">${course.description}</p>
                <div class="course-footer">
                    <div class="course-stat">
                        <span>📝</span>
                        <span id="notes-${course.id}">${getNotesCount(course.id)}</span>
                    </div>
                    <div class="course-stat">
                        <span>👥</span>
                        <span>${course.students}</span>
                    </div>
                </div>
                <button class="course-btn" onclick="event.stopPropagation(); toggleFavorite(${course.id})">
                    ${AppState.favorites.includes(course.id) ? '❤️ Favorited' : '🤍 Favorite'}
                </button>
            </div>
        </div>
    `).join('');
}

function getNotesCount(courseId) {
    return AppState.courseNotes[courseId] ? AppState.courseNotes[courseId].length : 0;
}

function renderFavoriteCourses() {
    const courseGrid = document.getElementById('courseGrid');
    if (!courseGrid) return;

    const favoriteCourses = AppState.courses.filter(c => AppState.favorites.includes(c.id));

    if (favoriteCourses.length === 0) {
        courseGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><p>No favorite courses yet.</p></div>';
        return;
    }

    courseGrid.innerHTML = favoriteCourses.map(course => `
        <div class="course-card favorite" onclick="openCourseDetail(${course.id})" style="cursor: pointer;">
            <div class="course-image">${course.icon}</div>
            <div class="course-info">
                <div class="course-header">
                    <div class="course-name">${course.name}</div>
                    <span class="course-year">${course.year}</span>
                </div>
                <div class="course-semester">Semester ${course.semester}</div>
                <p class="course-desc">${course.description}</p>
                <div class="course-footer">
                    <div class="course-stat">
                        <span>📝</span>
                        <span>${getNotesCount(course.id)}</span>
                    </div>
                    <div class="course-stat">
                        <span>👥</span>
                        <span>${course.students}</span>
                    </div>
                </div>
                <button class="course-btn" onclick="event.stopPropagation(); toggleFavorite(${course.id})">
                    ❤️ Remove
                </button>
            </div>
        </div>
    `).join('');
}

function toggleFavorite(courseId) {
    if (AppState.favorites.includes(courseId)) {
        AppState.favorites = AppState.favorites.filter(id => id !== courseId);
    } else {
        AppState.favorites.push(courseId);
    }
    localStorage.setItem('favorites', JSON.stringify(AppState.favorites));
    
    const year = document.getElementById('yearFilter') ? document.getElementById('yearFilter').value : 'all';
    const semester = document.getElementById('semesterFilter') ? document.getElementById('semesterFilter').value : 'all';
    const activeTab = document.querySelector('.tab-btn.active') ? document.querySelector('.tab-btn.active').getAttribute('data-tab') : 'all';
    if (activeTab === 'favorites') {
        renderFavoriteCourses();
    } else {
        renderCourseGrid(year, semester);
    }
}

// ===== OPEN COURSE DETAIL PAGE =====
function openCourseDetail(courseId) {
    window.location.href = `course-detail.html?id=${courseId}`;
}

function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) return;

    leaderboardList.innerHTML = AppState.leaderboard.map((entry, index) => `
        <li class="leaderboard-item">
            <span class="rank rank-${index + 1}">#${entry.rank}</span>
            <span class="leaderboard-name">${entry.name}</span>
            <span class="leaderboard-xp">${entry.xp} XP</span>
        </li>
    `).join('');
}

function renderProfileCard() {
    const profileCard = document.getElementById('profileCard');
    if (!profileCard) return;

    const user = AppState.userProfile;
    const initial = user.name.charAt(0).toUpperCase();

    profileCard.innerHTML = `
        <div class="profile-header">
            <div class="profile-avatar">${initial}</div>
            <div class="profile-info">
                <h3>Hey, ${user.name}! 👋</h3>
                <p>Profile ${user.profileCompletion}% complete</p>
            </div>
        </div>

        <div class="stat-card" style="background: rgba(255, 255, 255, 0.15); border: none;">
            <div class="stat-icon">⚡</div>
            <div class="stat-value">${user.streak}</div>
            <div class="stat-label">Daily Streak</div>
        </div>

        <div class="stat-card" style="background: rgba(255, 255, 255, 0.15); border: none;">
            <div class="stat-icon">⭐</div>
            <div class="stat-value">${user.xp}</div>
            <div class="stat-label">Total XP</div>
        </div>

        <button class="btn btn-secondary btn-block" style="margin-top: 16px;">
            View Profile
        </button>
    `;
}

// ===== UTILITY FUNCTIONS =====
function logout() {
    localStorage.removeItem('esenUser');
    localStorage.removeItem('favorites');
    AppState.currentUser = null;
    window.location.href = 'index.html';
}

function navigateTo(page) {
    const pageMap = {
        'dashboard': 'dashboard.html',
        'courses': 'courses.html',
        'favorites': 'favorites.html',
        'notes': 'notes.html'
    };
    window.location.href = pageMap[page] || 'dashboard.html';
}

// Initialize Favorites from localStorage
function initFavorites() {
    const stored = localStorage.getItem('favorites');
    if (stored) {
        AppState.favorites = JSON.parse(stored);
    }
}

// Call on page load
initFavorites();

// ===== EVENT DELEGATION FOR COURSE INTERACTIONS =====
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('course-btn')) {
        const courseCard = e.target.closest('.course-card');
        if (courseCard) {
            e.target.style.animation = 'pulse 0.3s ease';
        }
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-input');
        if (searchInput) searchInput.focus();
    }

    // Ctrl/Cmd + L to logout
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        logout();
    }
});

// ===== ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .course-card {
        animation: slideIn 0.3s ease backwards;
    }

    .course-card:nth-child(1) { animation-delay: 0.05s; }
    .course-card:nth-child(2) { animation-delay: 0.1s; }
    .course-card:nth-child(3) { animation-delay: 0.15s; }
    .course-card:nth-child(4) { animation-delay: 0.2s; }
    .course-card:nth-child(5) { animation-delay: 0.25s; }
    .course-card:nth-child(6) { animation-delay: 0.3s; }
`;
document.head.appendChild(style);

console.log('ESEN-Share App initialized successfully!');

// ===== COURSE DETAIL PAGE JAVASCRIPT =====
let currentCourseId = null;
let currentCourseData = null;

function initCourseDetail() {
    // Get course ID from URL
    const params = new URLSearchParams(window.location.search);
    currentCourseId = parseInt(params.get('id')) || 1;

    // Get course data
    currentCourseData = AppState.courses.find(c => c.id === currentCourseId);

    if (!currentCourseData) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Update page with course info
    document.getElementById('courseTitle').textContent = currentCourseData.name;
    document.getElementById('courseDesc').textContent = currentCourseData.description;
    document.getElementById('courseBreadcrumb').textContent = currentCourseData.name;
    
    // Dynamic stats from AppState
    const notesCount = AppState.courseNotes[currentCourseId] ? AppState.courseNotes[currentCourseId].length : 0;
    document.getElementById('courseStats').textContent = `📝 ${notesCount} notes • 👥 ${currentCourseData.students} students`;

    // Update share avatar with user initial
    const userInitial = AppState.userProfile.name.charAt(0).toUpperCase();
    document.getElementById('shareAvatar').textContent = userInitial;
    document.getElementById('shareUsername').textContent = AppState.userProfile.name;

    // Initialize course notes if not exists (empty array)
    if (!AppState.courseNotes[currentCourseId]) {
        AppState.courseNotes[currentCourseId] = [];
    }

    updateNotesDisplay();
}

function updateNotesDisplay() {
    const notes = AppState.courseNotes[currentCourseId] || [];
    
    // Only show sort dropdown if there are notes
    const sortDropdown = document.getElementById('sortSelect');
    if (sortDropdown) {
        sortDropdown.style.display = notes.length > 0 ? 'block' : 'none';
    }

    // Sort notes
    let sorted = [...notes];
    const sortBy = document.getElementById('sortSelect') ? document.getElementById('sortSelect').value : 'recent';
    
    if (notes.length > 0) {
        if (sortBy === 'likes') {
            sorted.sort((a, b) => b.likes - a.likes);
        } else if (sortBy === 'downloads') {
            sorted.sort((a, b) => b.downloads - a.downloads);
        } else {
            sorted.sort((a, b) => b.date - a.date);
        }
    }

    const notesGrid = document.getElementById('notesGrid');
    if (!notesGrid) return;
    
    if (sorted.length === 0) {
        notesGrid.innerHTML = `
            <div style="grid-column: 1/-1;">
                <div class="empty-state">
                    <div class="empty-state-icon">📚</div>
                    <div class="empty-state-text">No notes shared yet</div>
                    <div class="empty-state-subtext">Be the first to share a note in this course!</div>
                </div>
            </div>
        `;
    } else {
        notesGrid.innerHTML = sorted.map(note => createNoteCard(note)).join('');
    }

    // Update stats
    const notesCount = sorted.length;
    if (document.getElementById('courseStats')) {
        document.getElementById('courseStats').textContent = `📝 ${notesCount} notes • 👥 ${currentCourseData.students} students`;
    }
}

function createNoteCard(note) {
    const timeAgo = getTimeAgo(note.date);
    const isLiked = note.userLiked ? 'liked' : '';

    return `
        <div class="note-card">
            <div class="note-image-container">
                <img src="${note.image}" alt="${note.title}">
                <div class="download-overlay">
                    <button class="download-btn-overlay" onclick="downloadNote(${note.id})">
                        ⬇️ Download
                    </button>
                </div>
            </div>
            
            <div class="note-content">
                <div class="note-author">
                    <div class="author-avatar">${note.avatar}</div>
                    <div class="author-info">
                        <div class="author-name">${note.author}</div>
                        <div class="author-date">${timeAgo}</div>
                    </div>
                </div>
                
                <div class="note-title">${note.title}</div>
                
                <div class="note-stats">
                    <button class="stat-item like-btn ${isLiked}" onclick="toggleLike(${note.id})">
                        <span class="stat-icon">❤️</span>
                        <span>${note.likes}</span>
                    </button>
                    <div class="stat-item download-count">
                        <span class="stat-icon">⬇️</span>
                        <span>${note.downloads}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getTimeAgo(date) {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    return `${Math.floor(days / 365)} years ago`;
}

function toggleLike(noteId) {
    const notes = AppState.courseNotes[currentCourseId];
    const note = notes.find(n => n.id === noteId);

    if (note) {
        if (note.userLiked) {
            note.likes--;
            note.userLiked = false;
        } else {
            note.likes++;
            note.userLiked = true;
        }
        updateNotesDisplay();
    }
}

function downloadNote(noteId) {
    const notes = AppState.courseNotes[currentCourseId];
    const note = notes.find(n => n.id === noteId);

    if (note) {
        note.downloads++;
        updateNotesDisplay();
        
        // Trigger actual download
        const link = document.createElement('a');
        link.href = note.image;
        link.download = `${note.title}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

function shareNote(event) {
    if (event) event.preventDefault();

    const title = document.getElementById('noteTitle').value;
    const imagePreview = document.getElementById('imagePreview');

    if (!imagePreview.src || imagePreview.classList.contains('hidden')) {
        alert('Please upload an image');
        return;
    }

    // Create new note
    const newNote = {
        id: Date.now(),
        author: AppState.userProfile.name,
        avatar: AppState.userProfile.name.charAt(0).toUpperCase(),
        title: title,
        date: new Date(),
        image: imagePreview.src,
        likes: 0,
        downloads: 0,
        userLiked: false
    };

    // Add to course notes
    AppState.courseNotes[currentCourseId].unshift(newNote);

    // Clear form
    document.getElementById('shareForm').reset();
    imagePreview.classList.add('hidden');
    document.getElementById('uploadArea').classList.remove('has-image');

    // Update display
    updateNotesDisplay();
}

function previewImage() {
    const file = document.getElementById('noteImage').files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            preview.src = e.target.result;
            preview.classList.remove('hidden');
            document.getElementById('uploadArea').classList.add('has-image');
        };
        reader.readAsDataURL(file);
    }
}

function setupDragDrop() {
    const uploadArea = document.getElementById('uploadArea');
    const noteImage = document.getElementById('noteImage');

    if (!uploadArea) return;

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#2BA89F';
        uploadArea.style.background = 'rgba(43, 168, 159, 0.15)';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#4B7EC4';
        uploadArea.style.background = 'rgba(75, 126, 196, 0.02)';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#4B7EC4';
        uploadArea.style.background = 'rgba(75, 126, 196, 0.02)';

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            noteImage.files = files;
            previewImage();
        }
    });
}

// Initialize course detail page if on that page
if (document.body.classList.contains('course-detail-page')) {
    document.addEventListener('DOMContentLoaded', function() {
        initCourseDetail();
        setupDragDrop();
    });
}
