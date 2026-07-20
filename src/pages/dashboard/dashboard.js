/**
 * Halaman Dashboard - English Mate AI
 * Sprint 05 - Dashboard Placeholder
 */

export function render(container) {
    if (!container) return;

    // Muat file CSS secara dinamis agar aman dari error MIME type ES Module
    if (!document.getElementById('dashboard-css')) {
        const link = document.createElement('link');
        link.id = 'dashboard-css';
        link.rel = 'stylesheet';
        link.href = './src/pages/dashboard/dashboard.css';
        document.head.appendChild(link);
    }

    container.innerHTML = `
        <div class="dashboard-page">
            <!-- 1 & 2. Greeting & Welcome Text -->
            <div class="dashboard-header-section">
                <h1 class="dashboard-greeting">Hello, Learner! 👋</h1>
                <p class="dashboard-welcome-text">Welcome back to English Mate AI. Continue your language learning journey today.</p>
            </div>

            <!-- 3. Progress Card -->
            <div class="dashboard-section">
                <h2 class="section-title">Your Progress</h2>
                <div class="progress-grid">
                    <div class="card progress-card">
                        <div class="progress-info">
                            <span class="progress-label">Daily Goal</span>
                            <span class="progress-value">3 / 5 Lessons</span>
                        </div>
                        <div class="progress-bar-container">
                            <div class="progress-bar-fill" style="width: 60%;"></div>
                        </div>
                    </div>
                    <div class="card progress-card">
                        <div class="progress-info">
                            <span class="progress-label">Current Streak</span>
                            <span class="progress-value">🔥 4 Days</span>
                        </div>
                        <p class="progress-subtext">Keep it up to reach your weekly milestone!</p>
                    </div>
                </div>
            </div>

            <!-- 4. Quick Action -->
            <div class="dashboard-section">
                <h2 class="section-title">Quick Actions</h2>
                <div class="quick-action-grid">
                    <a href="#vocabulary" class="card action-card">
                        <span class="action-icon">📖</span>
                        <h3>Practice Vocabulary</h3>
                        <p>Review your saved words</p>
                    </a>
                    <a href="#grammar" class="card action-card">
                        <span class="action-icon">⚡</span>
                        <h3>Grammar Check</h3>
                        <p>Improve sentence structure</p>
                    </a>
                    <a href="#reading" class="card action-card">
                        <span class="action-icon">📚</span>
                        <h3>Reading Session</h3>
                        <p>Read interesting articles</p>
                    </a>
                    <a href="#quiz" class="card action-card">
                        <span class="action-icon">🎯</span>
                        <h3>Take a Quiz</h3>
                        <p>Test your knowledge</p>
                    </a>
                </div>
            </div>

            <!-- 5. Recent Activity -->
            <div class="dashboard-section">
                <h2 class="section-title">Recent Activity</h2>
                <div class="card activity-card">
                    <ul class="activity-list">
                        <li class="activity-item">
                            <span class="activity-bullet"></span>
                            <div class="activity-content">
                                <p class="activity-title">Completed Vocabulary Quiz: Unit 2</p>
                                <span class="activity-time">2 hours ago</span>
                            </div>
                        </li>
                        <li class="activity-item">
                            <span class="activity-bullet"></span>
                            <div class="activity-content">
                                <p class="activity-title">Read article: "The Future of AI"</p>
                                <span class="activity-time">Yesterday</span>
                            </div>
                        </li>
                        <li class="activity-item">
                            <span class="activity-bullet"></span>
                            <div class="activity-content">
                                <p class="activity-title">Reviewed 15 new flashcards</p>
                                <span class="activity-time">3 days ago</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

export function destroy() {
    // Hapus file CSS saat berpindah halaman jika diperlukan
    const cssLink = document.getElementById('dashboard-css');
    if (cssLink) {
        cssLink.remove();
    }
}