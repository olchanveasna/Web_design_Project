function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('liveClock').textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();               // Show time immediately
setInterval(updateClock, 1000); // Update every 1 second

// Wrapped in a function so these names can't clash with script.js
(function () {
    const form = document.getElementById('contactForm');
    const alertBox = document.getElementById('confirmationAlert');
    const fields = ['fullName', 'emailAddress', 'category', 'subject', 'message']
        .map(id => document.getElementById(id));
    const DRAFT_KEY = 'contactDraft';

    /* ---------- Feature 1: Form validation with error messages ---------- */

    form.noValidate = true; // use our messages instead of the browser's pop-ups

    function getError(field) {
        const value = field.value.trim();
        if (value === '') return 'This field is required.';
        if (field.id === 'fullName' && value.length < 2) return 'Name must be at least 2 characters.';
        if (field.id === 'emailAddress' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return 'Enter a valid email, like sarah@example.com.';
        }
        if (field.id === 'message' && value.length < 10) return 'Message must be at least 10 characters.';
        return '';
    }

    function validateField(field) {
        const message = getError(field);
        const errorText = document.getElementById(field.id + 'Error');
        errorText.textContent = message;
        field.classList.toggle('invalid', message !== '');
        field.setAttribute('aria-invalid', String(message !== ''));
        return message === '';
    }

    fields.forEach(field => {
        const errorText = document.createElement('small');
        errorText.id = field.id + 'Error';
        errorText.className = 'error-text';
        field.after(errorText);
        field.setAttribute('aria-describedby', errorText.id);

        field.addEventListener('input', () => {
            alertBox.hidden = true;
            if (field.classList.contains('invalid')) validateField(field);
            saveDraft();
        });
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        const invalid = fields.filter(field => !validateField(field));
        if (invalid.length > 0) {
            alertBox.hidden = true;
            invalid[0].focus();
            return;
        }
        form.reset();
        clearDraft();
        alertBox.hidden = false;
        alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    /* ---------- Feature 2: Save the draft with localStorage ---------- */

    function saveDraft() {
        const draft = {};
        fields.forEach(field => draft[field.id] = field.value);
        try {
            localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
        } catch (error) {
            // storage is blocked or full: the form still works
        }
    }

    function loadDraft() {
        try {
            const draft = JSON.parse(localStorage.getItem(DRAFT_KEY));
            if (!draft) return;
            fields.forEach(field => {
                if (draft[field.id] !== undefined) field.value = draft[field.id];
            });
        } catch (error) {
            // ignore an unreadable draft
        }
    }

    function clearDraft() {
        try {
            localStorage.removeItem(DRAFT_KEY);
        } catch (error) {
            // nothing to clear
        }
    }

    loadDraft();

    /* ---------- Feature 3: FAQ accordion ---------- */

    const questions = document.querySelectorAll('.faq-question');

    function setOpen(button, open) {
        button.setAttribute('aria-expanded', String(open));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
    }

    questions.forEach(button => {
        setOpen(button, false);
        button.addEventListener('click', () => {
            const wasOpen = button.getAttribute('aria-expanded') === 'true';
            questions.forEach(other => setOpen(other, false));
            setOpen(button, !wasOpen);
        });
    });
})();
