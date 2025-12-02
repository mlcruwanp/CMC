// API helper
const api = {
    async get(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`API error: ${response.statusText}`);
        return response.json();
    },
    async post(url, data) {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`API error: ${response.statusText}`);
        return response.json();
    },
    async put(url, data) {
        const response = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`API error: ${response.statusText}`);
        return response.json();
    },
    async delete(url) {
        const response = await fetch(url, { method: 'DELETE' });
        if (!response.ok) throw new Error(`API error: ${response.statusText}`);
        return response.json();
    }
};

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = link.dataset.page;

            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            const selectedPage = document.getElementById(pageName);
            if (selectedPage) {
                selectedPage.classList.add('active');
            }

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Update title
            const title = link.textContent;
            document.getElementById('page-title').textContent = title;

            // Load page data
            loadPageData(pageName);
        });
    });
}

// Load page data
async function loadPageData(pageName) {
    try {
        switch(pageName) {
            case 'dashboard':
                await loadDashboard();
                break;
            case 'patients':
                await loadPatients();
                break;
            case 'appointments':
                await loadAppointments();
                break;
            case 'medical-records':
                await loadMedicalRecords();
                break;
            case 'prescriptions':
                await loadPrescriptions();
                break;
            case 'billing':
                await loadBilling();
                break;
        }
    } catch (error) {
        console.error('Error loading page:', error);
        showToast('Error loading data', 'error');
    }
}

// Dashboard
async function loadDashboard() {
    try {
        // Fetch stats
        const patients = await api.get('/api/patients');
        const appointments = await api.get('/api/appointments');
        const prescriptions = await api.get('/api/prescriptions');
        const billing = await api.get('/api/billing');

        // Update stats
        document.getElementById('stat-patients').textContent = patients.length || 0;
        document.getElementById('stat-appointments').textContent = appointments.length || 0;
        document.getElementById('stat-prescriptions').textContent = prescriptions.length || 0;

        const totalRevenue = billing.reduce((sum, b) => sum + (b.amount || 0), 0);
        document.getElementById('stat-revenue').textContent = `$${totalRevenue.toFixed(2)}`;

        // Load recent appointments
        const tbody = document.querySelector('#recent-appointments-table tbody');
        tbody.innerHTML = '';

        const recentAppointments = appointments.slice(0, 5);
        recentAppointments.forEach(apt => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${apt.patientName || 'N/A'}</td>
                <td>${apt.date || 'N/A'}</td>
                <td>${apt.time || 'N/A'}</td>
                <td><span class="status-badge status-${apt.status || 'pending'}">${apt.status || 'Pending'}</span></td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Patients
async function loadPatients() {
    try {
        const patients = await api.get('/api/patients');
        const container = document.getElementById('patients-list');
        container.innerHTML = '';

        patients.forEach(patient => {
            const item = document.createElement('div');
            item.className = 'list-item';
            item.innerHTML = `
                <div class="list-item-content">
                    <h4>${patient.name || 'Unknown'}</h4>
                    <p>Email: ${patient.email || 'N/A'} | Phone: ${patient.phone || 'N/A'}</p>
                </div>
                <div class="list-item-actions">
                    <button class="btn btn-secondary btn-small" onclick="editPatient('${patient.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deletePatient('${patient.id}')">Delete</button>
                </div>
            `;
            container.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading patients:', error);
    }
}

// Add Patient
document.getElementById('add-patient-btn')?.addEventListener('click', () => {
    openModal('Add Patient', `
        <div class="form-group">
            <label>Name</label>
            <input type="text" id="patient-name" class="form-input" placeholder="Patient name">
        </div>
        <div class="form-group">
            <label>Email</label>
            <input type="email" id="patient-email" class="form-input" placeholder="Email address">
        </div>
        <div class="form-group">
            <label>Phone</label>
            <input type="tel" id="patient-phone" class="form-input" placeholder="Phone number">
        </div>
        <button type="submit" class="btn btn-primary">Add Patient</button>
    `, async (data) => {
        try {
            await api.post('/api/patients', {
                name: document.getElementById('patient-name').value,
                email: document.getElementById('patient-email').value,
                phone: document.getElementById('patient-phone').value
            });
            showToast('Patient added successfully');
            closeModal();
            await loadPatients();
        } catch (error) {
            showToast('Error adding patient', 'error');
        }
    });
});

// Appointments
async function loadAppointments() {
    try {
        const appointments = await api.get('/api/appointments');
        const container = document.getElementById('appointments-list');
        container.innerHTML = '';

        appointments.forEach(apt => {
            const item = document.createElement('div');
            item.className = 'list-item';
            item.innerHTML = `
                <div class="list-item-content">
                    <h4>${apt.patientName || 'Unknown'}</h4>
                    <p>Date: ${apt.date || 'N/A'} | Time: ${apt.time || 'N/A'} | Status: ${apt.status || 'Pending'}</p>
                </div>
                <div class="list-item-actions">
                    <button class="btn btn-secondary btn-small" onclick="editAppointment('${apt.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteAppointment('${apt.id}')">Delete</button>
                </div>
            `;
            container.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading appointments:', error);
    }
}

// Add Appointment
document.getElementById('add-appointment-btn')?.addEventListener('click', () => {
    openModal('Schedule Appointment', `
        <div class="form-group">
            <label>Patient Name</label>
            <input type="text" id="apt-patient" class="form-input" placeholder="Patient name">
        </div>
        <div class="form-group">
            <label>Date</label>
            <input type="date" id="apt-date" class="form-input">
        </div>
        <div class="form-group">
            <label>Time</label>
            <input type="time" id="apt-time" class="form-input">
        </div>
        <div class="form-group">
            <label>Status</label>
            <select id="apt-status" class="form-input">
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
            </select>
        </div>
        <button type="submit" class="btn btn-primary">Schedule</button>
    `, async () => {
        try {
            await api.post('/api/appointments', {
                patientName: document.getElementById('apt-patient').value,
                date: document.getElementById('apt-date').value,
                time: document.getElementById('apt-time').value,
                status: document.getElementById('apt-status').value
            });
            showToast('Appointment scheduled');
            closeModal();
            await loadAppointments();
        } catch (error) {
            showToast('Error scheduling appointment', 'error');
        }
    });
});

// Medical Records
async function loadMedicalRecords() {
    try {
        const records = await api.get('/api/medical-records');
        const container = document.getElementById('records-list');
        container.innerHTML = '';

        records.forEach(record => {
            const item = document.createElement('div');
            item.className = 'list-item';
            item.innerHTML = `
                <div class="list-item-content">
                    <h4>${record.patientName || 'Unknown'}</h4>
                    <p>Diagnosis: ${record.diagnosis || 'N/A'} | Date: ${record.date || 'N/A'}</p>
                </div>
                <div class="list-item-actions">
                    <button class="btn btn-secondary btn-small" onclick="editRecord('${record.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteRecord('${record.id}')">Delete</button>
                </div>
            `;
            container.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading medical records:', error);
    }
}

// Prescriptions
async function loadPrescriptions() {
    try {
        const prescriptions = await api.get('/api/prescriptions');
        const container = document.getElementById('prescriptions-list');
        container.innerHTML = '';

        prescriptions.forEach(px => {
            const item = document.createElement('div');
            item.className = 'list-item';
            item.innerHTML = `
                <div class="list-item-content">
                    <h4>${px.patientName || 'Unknown'}</h4>
                    <p>Medication: ${px.medication || 'N/A'} | Dosage: ${px.dosage || 'N/A'}</p>
                </div>
                <div class="list-item-actions">
                    <button class="btn btn-secondary btn-small" onclick="editPrescription('${px.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deletePrescription('${px.id}')">Delete</button>
                </div>
            `;
            container.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading prescriptions:', error);
    }
}

// Billing
async function loadBilling() {
    try {
        const billing = await api.get('/api/billing');
        const container = document.getElementById('billing-list');
        container.innerHTML = '';

        billing.forEach(bill => {
            const item = document.createElement('div');
            item.className = 'list-item';
            item.innerHTML = `
                <div class="list-item-content">
                    <h4>${bill.patientName || 'Unknown'}</h4>
                    <p>Amount: $${bill.amount || 0} | Status: ${bill.status || 'Pending'}</p>
                </div>
                <div class="list-item-actions">
                    <button class="btn btn-secondary btn-small" onclick="editBilling('${bill.id}')">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="deleteBilling('${bill.id}')">Delete</button>
                </div>
            `;
            container.appendChild(item);
        });
    } catch (error) {
        console.error('Error loading billing:', error);
    }
}

// Modal
function openModal(title, formHTML, onSubmit) {
    const modal = document.getElementById('modal');
    const form = document.getElementById('modal-form');
    form.innerHTML = formHTML;
    form.onsubmit = (e) => {
        e.preventDefault();
        onSubmit();
    };
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
}

// Delete functions
async function deletePatient(id) {
    if (confirm('Are you sure?')) {
        try {
            await api.delete(`/api/patients/${id}`);
            showToast('Patient deleted');
            await loadPatients();
        } catch (error) {
            showToast('Error deleting patient', 'error');
        }
    }
}

async function deleteAppointment(id) {
    if (confirm('Are you sure?')) {
        try {
            await api.delete(`/api/appointments/${id}`);
            showToast('Appointment deleted');
            await loadAppointments();
        } catch (error) {
            showToast('Error deleting appointment', 'error');
        }
    }
}

async function deleteRecord(id) {
    if (confirm('Are you sure?')) {
        try {
            await api.delete(`/api/medical-records/${id}`);
            showToast('Record deleted');
            await loadMedicalRecords();
        } catch (error) {
            showToast('Error deleting record', 'error');
        }
    }
}

async function deletePrescription(id) {
    if (confirm('Are you sure?')) {
        try {
            await api.delete(`/api/prescriptions/${id}`);
            showToast('Prescription deleted');
            await loadPrescriptions();
        } catch (error) {
            showToast('Error deleting prescription', 'error');
        }
    }
}

async function deleteBilling(id) {
    if (confirm('Are you sure?')) {
        try {
            await api.delete(`/api/billing/${id}`);
            showToast('Invoice deleted');
            await loadBilling();
        } catch (error) {
            showToast('Error deleting invoice', 'error');
        }
    }
}

// Close modal on click
document.querySelector('.close')?.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        closeModal();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    loadDashboard();
});
