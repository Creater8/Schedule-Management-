// Trainee management page script

document.addEventListener('DOMContentLoaded', function() {
    initTrainees();
});

async function initTrainees() {
    try {
        CommonUtils.showLoader();
        
        // Check authentication
        if (!CommonUtils.isAuthenticated()) {
            window.location.href = '../auth/login.html';
            return;
        }

        // Load trainees data
        const trainees = await CommonUtils.makeRequest(Config.API.ENDPOINTS.TRAINEES);
        
        // Render trainees list
        renderTraineesList(trainees);
        
        // Setup event listeners
        setupTraineeEventListeners();
        
        CommonUtils.hideLoader();
    } catch (error) {
        console.error('Error loading trainees:', error);
        CommonUtils.showAlert('Error loading trainees', 'danger');
        CommonUtils.hideLoader();
    }
}

function renderTraineesList(trainees) {
    const container = document.getElementById('trainees-content');
    
    let html = `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3>Trainees Management</h3>
            <button class="btn btn-primary" id="addTraineeBtn">Add New Trainee</button>
        </div>
        <div class="table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Trainee ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Course</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    trainees.forEach(trainee => {
        html += `
            <tr>
                <td>${trainee.id}</td>
                <td>${trainee.name}</td>
                <td>${trainee.email}</td>
                <td>${trainee.phone}</td>
                <td>${trainee.course}</td>
                <td><span class="badge ${trainee.status === 'active' ? 'bg-success' : 'bg-warning'}">${trainee.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-info edit-trainee" data-id="${trainee.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-trainee" data-id="${trainee.id}">Delete</button>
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

function setupTraineeEventListeners() {
    // Add trainee button
    const addBtn = document.getElementById('addTraineeBtn');
    if (addBtn) {
        addBtn.addEventListener('click', showAddTraineeModal);
    }

    // Edit trainee buttons
    document.querySelectorAll('.edit-trainee').forEach(btn => {
        btn.addEventListener('click', function() {
            editTrainee(this.dataset.id);
        });
    });

    // Delete trainee buttons
    document.querySelectorAll('.delete-trainee').forEach(btn => {
        btn.addEventListener('click', function() {
            deleteTrainee(this.dataset.id);
        });
    });
}

function showAddTraineeModal() {
    const modal = `
        <div class="modal fade" id="addTraineeModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add New Trainee</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="traineeForm">
                            <div class="mb-3">
                                <label class="form-label">Full Name</label>
                                <input type="text" class="form-control" id="name" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-control" id="email" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Phone</label>
                                <input type="tel" class="form-control" id="phone" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Course</label>
                                <select class="form-select" id="course" required>
                                    <option value="">Select a course</option>
                                    <option value="Python">Python</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="Data Science">Data Science</option>
                                </select>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" id="saveTraineeBtn">Save Trainee</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const container = document.getElementById('trainees-content');
    container.innerHTML += modal;
    
    const bootstrapModal = new bootstrap.Modal(document.getElementById('addTraineeModal'));
    bootstrapModal.show();
}

async function editTrainee(traineeId) {
    try {
        const trainee = await CommonUtils.makeRequest(`${Config.API.ENDPOINTS.TRAINEES}/${traineeId}`);
        console.log('Edit trainee:', trainee);
        CommonUtils.showAlert('Edit functionality coming soon', 'info');
    } catch (error) {
        console.error('Error loading trainee:', error);
        CommonUtils.showAlert('Error loading trainee', 'danger');
    }
}

async function deleteTrainee(traineeId) {
    if (confirm('Are you sure you want to delete this trainee?')) {
        try {
            CommonUtils.showLoader();
            await CommonUtils.makeRequest(`${Config.API.ENDPOINTS.TRAINEES}/${traineeId}`, 'DELETE');
            CommonUtils.showAlert('Trainee deleted successfully', 'success');
            initTrainees();
        } catch (error) {
            console.error('Error deleting trainee:', error);
            CommonUtils.showAlert('Error deleting trainee', 'danger');
            CommonUtils.hideLoader();
        }
    }
}
