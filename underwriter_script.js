document.addEventListener('DOMContentLoaded', function() {
    // ... (existing code for non-clickable nav link in underwriter_script.js) ...

    const createInsuranceForm = document.getElementById('createInsuranceForm');
    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');

    createInsuranceForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        // Clear previous error messages
        document.querySelectorAll('.error-text').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-group input, .form-group select').forEach(el => el.style.borderColor = '#ccc');

        let isValid = true;

        // 1. Vehicle No (Max 10 chars, required)
        const vehicleNo = document.getElementById('vehicleNo');
        if (vehicleNo.value.trim() === '') {
            showError(vehicleNo, 'Vehicle Number is required.');
            isValid = false;
        } else if (vehicleNo.value.length > 10) {
            showError(vehicleNo, 'Vehicle Number cannot exceed 10 characters.');
            isValid = false;
        }

        // 2. Vehicle Type (Dropdown, required)
        const vehicleType = document.getElementById('vehicleType');
        if (vehicleType.value === '') {
            showError(vehicleType, 'Vehicle Type is required.');
            isValid = false;
        }

        // 3. Customer Name (Max 50 chars, required)
        const customerName = document.getElementById('customerName');
        if (customerName.value.trim() === '') {
            showError(customerName, 'Customer Name is required.');
            isValid = false;
        } else if (customerName.value.length > 50) {
            showError(customerName, 'Customer Name cannot exceed 50 characters.');
            isValid = false;
        }

        // 4. Engine No (Required)
        const engineNo = document.getElementById('engineNo');
        if (engineNo.value.trim() === '') {
            showError(engineNo, 'Engine Number is required.');
            isValid = false;
        }
        // Add more specific validation for EngineNo if it needs to be numeric or a specific pattern
        // Example: if (!/^\d+$/.test(engineNo.value)) { showError(engineNo, 'Engine Number must be numeric.'); isValid = false; }


        // 5. Chasis No (Required)
        const chasisNo = document.getElementById('chasisNo');
        if (chasisNo.value.trim() === '') {
            showError(chasisNo, 'Chasis Number is required.');
            isValid = false;
        }
        // Add more specific validation for ChasisNo if it needs to be numeric or a specific pattern
        // Example: if (!/^\d+$/.test(chasisNo.value)) { showError(chasisNo, 'Chasis Number must be numeric.'); isValid = false; }


        // 6. Phone No (10 digits, required)
        const phoneNo = document.getElementById('phoneNo');
        const phoneRegex = /^[0-9]{10}$/;
        if (phoneNo.value.trim() === '') {
            showError(phoneNo, 'Phone Number is required.');
            isValid = false;
        } else if (!phoneRegex.test(phoneNo.value)) {
            showError(phoneNo, 'Phone Number must be exactly 10 digits.');
            isValid = false;
        }

        // 7. Premium Amnt (Number field, required, min 0)
        const premiumAmnt = document.getElementById('premiumAmnt');
        if (premiumAmnt.value.trim() === '') {
            showError(premiumAmnt, 'Premium Amount is required.');
            isValid = false;
        } else if (parseFloat(premiumAmnt.value) < 0) {
            showError(premiumAmnt, 'Premium Amount cannot be negative.');
            isValid = false;
        }

        // 8. Insurance Type (Dropdown, required)
        const insuranceType = document.getElementById('insuranceType');
        if (insuranceType.value === '') {
            showError(insuranceType, 'Insurance Type is required.');
            isValid = false;
        }

        // 9. From Date (Required)
        const fromDate = document.getElementById('fromDate');
        if (fromDate.value === '') {
            showError(fromDate, 'From Date is required.');
            isValid = false;
        }

        // 10. To Date (Required, must be after From Date)
        const toDate = document.getElementById('toDate');
        if (toDate.value === '') {
            showError(toDate, 'To Date is required.');
            isValid = false;
        } else if (fromDate.value && new Date(toDate.value) < new Date(fromDate.value)) {
            showError(toDate, 'To Date cannot be before From Date.');
            isValid = false;
        }

        // 11. Underwriter ID (Required)
        const underwriterIdPolicy = document.getElementById('underwriterIdPolicy');
        if (underwriterIdPolicy.value.trim() === '') {
            showError(underwriterIdPolicy, 'Underwriter ID is required.');
            isValid = false;
        }

        if (isValid) {
            // If all validation passes, log data (simulate submission)
            const formData = {
                vehicleNo: vehicleNo.value,
                vehicleType: vehicleType.value,
                customerName: customerName.value,
                engineNo: engineNo.value,
                chasisNo: chasisNo.value,
                phoneNo: phoneNo.value,
                premiumAmnt: premiumAmnt.value,
                insuranceType: insuranceType.value,
                fromDate: fromDate.value,
                toDate: toDate.value,
                underwriterId: underwriterIdPolicy.value
            };
            console.log('Form data ready for submission:', formData);

            // In a real application, send this data to your backend server
            // using Fetch API or XMLHttpRequest.
            // Example:
            // fetch('/api/create-insurance', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         showToast('Insurance policy created successfully!', 'success');
            //         createInsuranceForm.reset(); // Clear the form after success
            //     } else {
            //         showToast('Failed to create insurance policy: ' + data.message, 'error');
            //     }
            // })
            // .catch(error => {
            //     console.error('Error:', error);
            //     showToast('An error occurred. Please try again.', 'error');
            // });

            // For demonstration purposes:
            showToast('Insurance policy created successfully!', 'success');
            createInsuranceForm.reset(); // Clear the form after success

        } else {
            showToast('Please correct the errors in the form.', 'error');
        }
    });

    // Helper function to show error messages
    function showError(inputElement, message) {
        inputElement.style.borderColor = 'red';
        const errorTextElement = inputElement.nextElementSibling; // Assuming <small> is next sibling
        if (errorTextElement && errorTextElement.classList.contains('error-text')) {
            errorTextElement.textContent = message;
        } else {
            // Fallback if structure changes or for inputs without a dedicated <small>
            alert(message); // Could be more sophisticated, e.g., create a new small tag
        }
    }

    // Toast Notification Function
    function showToast(message, type = 'success') {
        toastMessage.textContent = message;
        toastNotification.className = 'toast-notification show ' + type; // Add 'show' and type class
        setTimeout(function(){
            toastNotification.className = toastNotification.className.replace('show', ''); // Hide after 3 seconds
        }, 3000);
    }
});
