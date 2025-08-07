document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.navbar ul li a');
    const contentSections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            contentSections.forEach(section => section.classList.remove('active'));

            const targetContentId = this.dataset.content;
            const targetSection = document.getElementById(targetContentId);
            if (targetSection) {
                targetSection.classList.add('active');

                // Refresh underwriters list if viewing all
                if (targetContentId === 'viewAllUnderwriters') {
                    displayUnderwriters(underwriters);
                }
            }
        });
    });

    // In-memory storage for Underwriters
    const underwriters = [];

    // --------- UNDERWRITER REGISTRATION ---------
    const registrationForm = document.getElementById('underwriterRegistrationForm');

    registrationForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const underwriterId = document.getElementById('underwriterId').value.trim();
        const name = document.getElementById('underwriterName').value.trim();
        const dob = document.getElementById('dob').value;
        const joiningDate = document.getElementById('joiningDate').value;
        const password = document.getElementById('defaultPassword').value;

        // Basic validation
        if (!underwriterId || !name || !dob || !joiningDate || !password) {
            alert("Please fill in all fields.");
            return;
        }

        // Check for duplicate ID
        if (underwriters.some(u => u.underwriterId === underwriterId)) {
            alert("Underwriter with this ID already exists.");
            return;
        }

        underwriters.push({
            underwriterId,
            name,
            dob,
            joiningDate,
            password // In real apps, passwords should be hashed
        });

        alert(`Underwriter ${name} registered successfully!`);
        registrationForm.reset();
    });

    // --------- SEARCH UNDERWRITER ---------
    const searchInput = document.getElementById('underwriterSearchId');
    const searchButton = document.getElementById('searchUnderwriterBtn');
    const searchResultsDiv = document.getElementById('search-results');

    searchButton.addEventListener('click', function () {
        const id = searchInput.value.trim();

        if (!id) {
            searchResultsDiv.innerHTML = `<p style="color: orange;">Please enter an Underwriter ID to search.</p>`;
            return;
        }

        const found = underwriters.find(u => u.underwriterId === id);

        if (found) {
            searchResultsDiv.innerHTML = `
                <h3>Underwriter Found:</h3>
                <p><strong>ID:</strong> ${found.underwriterId}</p>
                <p><strong>Name:</strong> ${found.name}</p>
                <p><strong>DOB:</strong> ${found.dob}</p>
                <p><strong>Joining Date:</strong> ${found.joiningDate}</p>
            `;
        } else {
            searchResultsDiv.innerHTML = `<p>No Underwriter found with ID: ${id}</p>`;
        }
    });

    // --------- VIEW ALL UNDERWRITERS ---------
    const underwritersTableBody = document.querySelector('#underwritersTable tbody');

    function displayUnderwriters(underwritersList) {
        underwritersTableBody.innerHTML = '';

        if (underwritersList.length === 0) {
            underwritersTableBody.innerHTML = `<tr><td colspan="4" style="text-align: center;">No Underwriters registered.</td></tr>`;
            return;
        }

        underwritersList.forEach(u => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${u.underwriterId}</td>
                <td>${u.name}</td>
                <td>${u.dob}</td>
                <td>${u.joiningDate}</td>
            `;
            underwritersTableBody.appendChild(row);
        });
    }

    // --------- UPDATE PASSWORD ---------
    const updatePasswordForm = document.getElementById('updatePasswordForm');
    const newPasswordInput = document.getElementById('newPassword');
    const confirmNewPasswordInput = document.getElementById('confirmNewPassword');
    const newPasswordHelp = document.getElementById('newPasswordHelp');
    const confirmPasswordHelp = document.getElementById('confirmPasswordHelp');

    newPasswordInput.addEventListener('input', function () {
        const password = newPasswordInput.value;
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()])[A-Za-z\d!@#$%^&*()]{8,}$/;

        if (regex.test(password)) {
            newPasswordInput.style.borderColor = 'green';
            newPasswordHelp.textContent = 'Password meets requirements.';
            newPasswordHelp.style.color = 'green';
        } else {
            newPasswordInput.style.borderColor = 'red';
            newPasswordHelp.textContent = 'Password must meet requirements.';
            newPasswordHelp.style.color = 'red';
        }

        checkConfirmPassword();
    });

    confirmNewPasswordInput.addEventListener('input', checkConfirmPassword);

    function checkConfirmPassword() {
        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmNewPasswordInput.value;

        if (confirmPassword === '') {
            confirmPasswordHelp.textContent = '';
            confirmNewPasswordInput.style.borderColor = '#ccc';
        } else if (newPassword === confirmPassword) {
            confirmPasswordHelp.textContent = 'Passwords match.';
            confirmPasswordHelp.style.color = 'green';
            confirmNewPasswordInput.style.borderColor = 'green';
        } else {
            confirmPasswordHelp.textContent = 'Passwords do not match.';
            confirmPasswordHelp.style.color = 'red';
            confirmNewPasswordInput.style.borderColor = 'red';
        }
    }

    updatePasswordForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const id = document.getElementById('underwriterIdUpdate').value.trim();
        const oldPassword = document.getElementById('oldPassword').value;
        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmNewPasswordInput.value;

        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()])[A-Za-z\d!@#$%^&*()]{8,}$/;

        if (!regex.test(newPassword)) {
            alert("New password does not meet the requirements.");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        const user = underwriters.find(u => u.underwriterId === id);

        if (!user) {
            alert("Underwriter not found.");
            return;
        }

        if (user.password !== oldPassword) {
            alert("Old password is incorrect.");
            return;
        }

        user.password = newPassword;
        alert("Password updated successfully!");

        updatePasswordForm.reset();
        newPasswordHelp.textContent = '(Min 8 chars, incl. 1 uppercase, 1 lowercase, 1 digit, 1 special char)';
        newPasswordHelp.style.color = 'grey';
        confirmPasswordHelp.textContent = '';
        newPasswordInput.style.borderColor = '#ccc';
        confirmNewPasswordInput.style.borderColor = '#ccc';
    });

    // --------- DELETE UNDERWRITER (Reusing Search UI) ---------
    const deleteSection = document.getElementById('deleteUnderwriter');
    if (deleteSection) {
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete Underwriter';
        deleteBtn.style.marginTop = '10px';
        deleteBtn.style.backgroundColor = '#dc3545';
        deleteBtn.style.color = 'white';
        deleteBtn.style.padding = '10px 20px';
        deleteBtn.style.border = 'none';
        deleteBtn.style.borderRadius = '5px';
        deleteBtn.style.cursor = 'pointer';

        deleteSection.appendChild(deleteBtn);

        deleteBtn.addEventListener('click', function () {
            const id = searchInput.value.trim();

            if (!id) {
                alert("Please enter an ID to delete.");
                return;
            }

            const index = underwriters.findIndex(u => u.underwriterId === id);

            if (index === -1) {
                alert("Underwriter not found.");
                return;
            }

            const confirmed = confirm(`Are you sure you want to delete Underwriter ID: ${id}?`);
            if (confirmed) {
                underwriters.splice(index, 1);
                alert("Underwriter deleted.");
                searchResultsDiv.innerHTML = `<p>Underwriter with ID ${id} has been deleted.</p>`;
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".navbar a");
    const sections = document.querySelectorAll(".content-section");

    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            // Get the target content ID from data-content attribute
            const targetId = link.getAttribute("data-content");

            // Remove 'active' from all sections
            sections.forEach(section => {
                section.classList.remove("active");
            });

            // Add 'active' to the selected section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add("active");
            }
        });
    });
});

