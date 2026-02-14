// Form functionality
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const emailInput = document.getElementById('email');
    const teamNameInput = document.getElementById('teamName');
    const externalNeedsInput = document.getElementById('externalNeeds');
    const saveEmailCheckbox = document.getElementById('saveEmail');
    const userEmailDisplay = document.getElementById('userEmail');
    const emailToSave = document.getElementById('emailToSave');
    const changeAccountLink = document.getElementById('changeAccount');

    // Update email in checkbox label when email changes
    emailInput.addEventListener('input', function() {
        emailToSave.textContent = this.value || 'firasoomhiri@gmail.com';
    });

    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            email: emailInput.value.trim(),
            teamName: teamNameInput.value.trim(),
            externalNeeds: externalNeedsInput.value.trim(),
            saveEmail: saveEmailCheckbox.checked
        };

        // Validate required fields
        if (!formData.email || !formData.teamName || !formData.externalNeeds) {
            alert('Veuillez remplir tous les champs obligatoires.');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Veuillez entrer une adresse e-mail valide.');
            emailInput.focus();
            return;
        }

        // Validate minimum length for external needs
        if (formData.externalNeeds.length < 10) {
            alert('Veuillez fournir plus de détails sur vos besoins de l\'extérieur de la faculté (minimum 10 caractères).');
            externalNeedsInput.focus();
            return;
        }

        // Simulate form submission (you can replace this with actual submission logic)
        console.log('Form submitted:', formData);
        
        // Show success message
        alert('Formulaire soumis avec succès!\n\n' +
              'Email: ' + formData.email + '\n' +
              'Nom de l\'équipe: ' + formData.teamName + '\n' +
              'Besoins externes: ' + formData.externalNeeds.substring(0, 50) + '...\n' +
              'Enregistrer email: ' + (formData.saveEmail ? 'Oui' : 'Non'));
        
        // Optionally reset form or redirect
        // form.reset();
    });

    // Handle "Change Account" link
    changeAccountLink.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Prompt for new email
        const newEmail = prompt('Entrez votre nouvelle adresse e-mail:', userEmailDisplay.textContent);
        
        if (newEmail && newEmail.trim() !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(newEmail.trim())) {
                userEmailDisplay.textContent = newEmail.trim();
                emailInput.value = newEmail.trim();
                emailToSave.textContent = newEmail.trim();
            } else {
                alert('Veuillez entrer une adresse e-mail valide.');
            }
        }
    });

    // Auto-fill email from user email display if email field is empty
    if (!emailInput.value || emailInput.value === '') {
        emailInput.value = userEmailDisplay.textContent;
    }

    // Add visual feedback for required fields
    const requiredInputs = form.querySelectorAll('input[required], textarea[required]');
    requiredInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = '#d93025';
            } else {
                this.style.borderColor = '#dadce0';
            }
        });

        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#dadce0';
            }
        });
    });
});
