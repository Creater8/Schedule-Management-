// Dashboard page script

document.addEventListener('DOMContentLoaded', function() {
    initDashboard();
});

async function initDashboard() {
    try {
        CommonUtils.showLoader();
        
        // Check user authentication
        if (!CommonUtils.isAuthenticated()) {
            window.location.href = '../auth/login.html';
            return;
        }

        // Load dashboard data
        const dashboardData = await CommonUtils.makeRequest(Config.API.ENDPOINTS.DASHBOARD);
        
        // Render dashboard components
        renderDashboardMetrics(dashboardData.metrics);
        renderRecentSchedules(dashboardData.schedules);
        renderUpcomingEvents(dashboardData.events);
        
        CommonUtils.hideLoader();
    } catch (error) {
        console.error('Error loading dashboard:', error);
        CommonUtils.showAlert('Error loading dashboard', 'danger');
        CommonUtils.hideLoader();
    }
}

function renderDashboardMetrics(metrics) {
    const container = document.getElementById('dashboard-content');
    
    const metricsHtml = `
        <div class="row mb-4">
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <h6 class="card-title">Total Trainers</h6>
                        <h2>${metrics.totalTrainers}</h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <h6 class="card-title">Total Trainees</h6>
                        <h2>${metrics.totalTrainees}</h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <h6 class="card-title">Active Schedules</h6>
                        <h2>${metrics.activeSchedules}</h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <h6 class="card-title">Pending Reports</h6>
                        <h2>${metrics.pendingReports}</h2>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = metricsHtml;
}

function renderRecentSchedules(schedules) {
    const container = document.getElementById('dashboard-content');
    
    let schedulesHtml = '<h4 class="mt-5">Recent Schedules</h4>';
    schedulesHtml += '<div class="table-responsive"><table class="table">';
    schedulesHtml += '<thead><tr><th>Schedule ID</th><th>Trainer</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>';
    
    schedules.forEach(schedule => {
        schedulesHtml += `
            <tr>
                <td>${schedule.id}</td>
                <td>${schedule.trainerName}</td>
                <td>${CommonUtils.formatDate(schedule.date)}</td>
                <td><span class="badge bg-info">${schedule.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-primary">View</button>
                </td>
            </tr>
        `;
    });
    
    schedulesHtml += '</tbody></table></div>';
    container.innerHTML += schedulesHtml;
}

function renderUpcomingEvents(events) {
    const container = document.getElementById('dashboard-content');
    
    let eventsHtml = '<h4 class="mt-5">Upcoming Events</h4>';
    eventsHtml += '<ul class="list-group">';
    
    events.forEach(event => {
        eventsHtml += `
            <li class="list-group-item">
                <strong>${event.title}</strong>
                <br>
                <small class="text-muted">${CommonUtils.formatDate(event.date)} - ${event.location}</small>
            </li>
        `;
    });
    
    eventsHtml += '</ul>';
    container.innerHTML += eventsHtml;
}
