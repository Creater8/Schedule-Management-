// Schedule management page script

document.addEventListener('DOMContentLoaded', function() {
    initSchedules();
});

async function initSchedules() {
    try {
        CommonUtils.showLoader();
        
        // Check authentication
        if (!CommonUtils.isAuthenticated()) {
            window.location.href = '../auth/login.html';
            return;
        }

        // Load schedules data
        const schedules = await CommonUtils.makeRequest(Config.API.ENDPOINTS.SCHEDULES);
        
        // Render schedules list
        renderSchedulesList(schedules);
        
        // Setup event listeners
        setupScheduleEventListeners();
        
        CommonUtils.hideLoader();
    } catch (error) {
        console.error('Error loading schedules:', error);
        CommonUtils.showAlert('Error loading schedules', 'danger');
        CommonUtils.hideLoader();
    }
}

function renderSchedulesList(schedules) {
    const container = document.getElementById('schedules-content');
    
    let html = `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3>Schedule Management</h3>
            <button class="btn btn-primary" id="addScheduleBtn">Add New Schedule</button>
        </div>
        <div class="table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Schedule ID</th>
                        <th>Trainer</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    schedules.forEach(schedule => {
        html += `
            <tr>
                <td>${schedule.id}</td>
                <td>${schedule.trainer}</td>
                <td>${CommonUtils.formatDate(schedule.date)}</td>
                <td>${schedule.time}</td>
                <td>${schedule.location}</td>
                <td><span class="badge bg-success">${schedule.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-info edit-schedule" data-id="${schedule.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-schedule" data-id="${schedule.id}">Delete</button>
                </td>
            </tr>
        `;
    });
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    container.innerHTML = html;
}

function setupScheduleEventListeners() {
    // Add schedule button
    const addBtn = document.getElementById('addScheduleBtn');
    if (addBtn) {
        addBtn.addEventListener('click', showAddScheduleModal);
    }

    // Edit schedule buttons
    document.querySelectorAll('.edit-schedule').forEach(btn => {
        btn.addEventListener('click', function() {
            editSchedule(this.dataset.id);
        });
    });

    // Delete schedule buttons
    document.querySelectorAll('.delete-schedule').forEach(btn => {
        btn.addEventListener('click', function() {
            deleteSchedule(this.dataset.id);
        });
    });
}

function showAddScheduleModal() {
    const modal = `
        <div class="modal fade" id="addScheduleModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add New Schedule</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="scheduleForm">
                            <div class="mb-3">
                                <label class="form-label">Trainer</label>
                                <input type="text" class="form-control" id="trainer" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Date</label>
                                <input type="date" class="form-control" id="date" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Time</label>
                                <input type="time" class="form-control" id="time" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Location</label>
                                <input type="text" class="form-control" id="location" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" id="saveScheduleBtn">Save Schedule</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const container = document.getElementById('schedules-content');
    container.innerHTML += modal;
    
    const bootstrapModal = new bootstrap.Modal(document.getElementById('addScheduleModal'));
    bootstrapModal.show();
}

async function editSchedule(scheduleId) {
    try {
        const schedule = await CommonUtils.makeRequest(`${Config.API.ENDPOINTS.SCHEDULES}/${scheduleId}`);
        // Display edit modal with schedule data
        console.log('Edit schedule:', schedule);
        CommonUtils.showAlert('Edit functionality coming soon', 'info');
    } catch (error) {
        console.error('Error loading schedule:', error);
        CommonUtils.showAlert('Error loading schedule', 'danger');
    }
}

async function deleteSchedule(scheduleId) {
    if (confirm('Are you sure you want to delete this schedule?')) {
        try {
            CommonUtils.showLoader();
            await CommonUtils.makeRequest(`${Config.API.ENDPOINTS.SCHEDULES}/${scheduleId}`, 'DELETE');
            CommonUtils.showAlert('Schedule deleted successfully', 'success');
            initSchedules();
        } catch (error) {
            console.error('Error deleting schedule:', error);
            CommonUtils.showAlert('Error deleting schedule', 'danger');
            CommonUtils.hideLoader();
        }
    }
}
