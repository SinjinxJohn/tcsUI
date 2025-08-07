document.addEventListener('DOMContentLoaded',function(){
        const loginForm = document.getElementById('loginForm');
        const roleSelect = document.getElementById('role');
        const userIdInput = document.getElementById('userId');
        const passwordinput = document.getElementById('password');

        loginForm.addEventListener('submit',function(event){
            event.preventDefault();


            const selectedRole =roleSelect.value;
            // const userId = userIdInput.value
            // const password = passwordinput.value;

            if(selectedRole=== 'admin'){
                window.location.href = 'admin_page.html';

            }else if(selectedRole==='underwriter'){
                window.location.href = 'underwriter_page.html';
            }
        });

});