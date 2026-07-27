// Trainer management page script

document.addEventListener('DOMContentLoaded', function() {
    initTrainers();
});

async function initTrainers() {
    try {
        CommonUtils.showLoader();
        
        // Check authentication
        if (!CommonUtils.isAuthenticated()) {
            window.location.href = '../auth/login.html';
            return;
        }

        // Load trainers data
        const trainers = await CommonUtils.makeRequest(Config.API.ENDPOINTS.TRAINERS);
        
        // Render trainers list
        renderTrainersList(trainers);
        
        // Setup event listeners
        setupTrainerEventListeners();
        
        CommonUtils.hideLoader();
    } catch (error) {
        console.error('Error loading trainers:', error);
        CommonUtils.showAlert('Error loading trainers', 'danger');
        CommonUtils.hideLoader();
    }
}

function renderTrainersList(trainers) {
    const container = document.getElementById('trainers-content');
    
    let html = `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h3>Trainers Management</h3>
            <button class="btn btn-primary" id="addTrainerBtn">Add New Trainer</button>
        </div>
        <div class="table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Trainer ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Specialization</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    trainers.forEach(trainer => {
        html += `
            <tr>
                <td>${trainer.id}</td>
                <td>${trainer.name}</td>
                <td>${trainer.email}</td>
                <td>${trainer.phone}</td>
                <td>${trainer.specialization}</td>
                <td><span class="badge ${trainer.status === 'active' ? 'bg-success' : 'bg-warning'}">${trainer.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-info edit-trainer" data-id="${trainer.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-trainer" data-id="${trainer.id}">Delete</button>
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

function setupTrainerEventListeners() {
    // Add trainer button
    const addBtn = document.getElementById('addTrainerBtn');
    if (addBtn) {
        addBtn.addEventListener('click', showAddTrainerModal);
    }

    // Edit trainer buttons
    document.querySelectorAll('.edit-trainer').forEach(btn => {
        btn.addEventListener('click', function() {
            editTrainer(this.dataset.id);
        });
    });

    // Delete trainer buttons
    document.querySelectorAll('.delete-trainer').forEach(btn => {
        btn.addEventListener('click', function() {
            deleteTrainer(this.dataset.id);
        });
    });
}

function showAddTrainerModal() {
    const modal = `
        <div class="modal fade" id="addTrainerModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add New Trainer</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="trainerForm">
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
                                <label class="form-label">Specialization</label>
                                <input type="text" class="form-control" id="specialization" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" id="saveTrainerBtn">Save Trainer</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const container = document.getElementById('trainers-content');
    container.innerHTML += modal;
    
    const bootstrapModal = new bootstrap.Modal(document.getElementById('addTrainerModal'));
    bootstrapModal.show();
}

async function editTrainer(trainerId) {
    try {
        const trainer = await CommonUtils.makeRequest(`${Config.API.ENDPOINTS.TRAINERS}/${trainerId}`);
        console.log('Edit trainer:', trainer);
        CommonUtils.showAlert('Edit functionality coming soon', 'info');
    } catch (error) {
        console.error('Error loading trainer:', error);
        CommonUtils.showAlert('Error loading trainer', 'danger');
    }
}

async function deleteTrainer(trainerId) {
    if (confirm('Are you sure you want to delete this trainer?')) {
        try {
            CommonUtils.showLoader();
            await CommonUtils.makeRequest(`${Config.API.ENDPOINTS.TRAINERS}/${trainerId}`, 'DELETE');
            CommonUtils.showAlert('Trainer deleted successfully', 'success');
            initTrainers();
        } catch (error) {
            console.error('Error deleting trainer:', error);
            CommonUtils.showAlert('Error deleting trainer', 'danger');
            CommonUtils.hideLoader();
        }
    }
}
