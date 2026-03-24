document.getElementById('feedbackForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Validation function
    const errors = [];

    // Check Date
    const date = document.querySelector('#date').value.trim();
    if (!date) {
        errors.push('Date is required');
    }

    // Check Technical Function
    const technicalFunction = document.getElementById('technicalFunction').value.trim();
    if (!technicalFunction) {
        errors.push('Technical Function is required');
    }

    // Check Rank
    const rank = document.querySelector('input[name="rank"]:checked');
    if (!rank) {
        errors.push('Rank must be selected');
    }

    // Check QMS questions (q1-q4)
    const qmsQuestions = ['q1', 'q2', 'q3', 'q4'];
    qmsQuestions.forEach(q => {
        if (!document.querySelector(`input[name="${q}"]:checked`)) {
            errors.push(`QMS question "${q}" is required`);
        }
    });

    // Check Work Processes questions (w1-w4)
    const workQuestions = ['w1', 'w2', 'w3', 'w4'];
    workQuestions.forEach(w => {
        if (!document.querySelector(`input[name="${w}"]:checked`)) {
            errors.push(`Work Processes question "${w}" is required`);
        }
    });

    // Check Training questions (t1-t3)
    const trainingQuestions = ['t1', 't2', 't3'];
    trainingQuestions.forEach(t => {
        if (!document.querySelector(`input[name="${t}"]:checked`)) {
            errors.push(`Training question "${t}" is required`);
        }
    });

    // Display errors or submit
    if (errors.length > 0) {
        const errorMessage = document.getElementById('errorMessage');
        const errorList = document.getElementById('errorList');

        // Clear previous errors
        errorList.innerHTML = '';

        // Add error items
        errors.forEach(error => {
            const li = document.createElement('li');
            li.textContent = error;
            errorList.appendChild(li);
        });

        // Show error message
        errorMessage.classList.add('show');

        // Scroll to top to see errors
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
        // Hide error message
        document.getElementById('errorMessage').classList.remove('show');

        // Capture all form values
        const formData = {
            date: document.querySelector('input[type="text"]').value,
            technicalFunction: document.querySelectorAll('input[type="text"]')[1].value,
            rank: document.querySelector('input[name="rank"]:checked')?.value || 'Not selected',
            qms: {
                q1: document.querySelector('input[name="q1"]:checked')?.value || 'Not selected',
                q2: document.querySelector('input[name="q2"]:checked')?.value || 'Not selected',
                q3: document.querySelector('input[name="q3"]:checked')?.value || 'Not selected',
                q4: document.querySelector('input[name="q4"]:checked')?.value || 'Not selected'
            },
            qmsComments: document.querySelectorAll('textarea')[0].value,
            workProcesses: {
                w1: document.querySelector('input[name="w1"]:checked')?.value || 'Not selected',
                w2: document.querySelector('input[name="w2"]:checked')?.value || 'Not selected',
                w3: document.querySelector('input[name="w3"]:checked')?.value || 'Not selected',
                w4: document.querySelector('input[name="w4"]:checked')?.value || 'Not selected'
            },
            workProcessesComments: document.querySelectorAll('textarea')[1].value,
            training: {
                t1: document.querySelector('input[name="t1"]:checked')?.value || 'Not selected',
                t2: document.querySelector('input[name="t2"]:checked')?.value || 'Not selected',
                t3: document.querySelector('input[name="t3"]:checked')?.value || 'Not selected'
            },
            trainingComments: document.querySelectorAll('textarea')[2].value,
            areasOfImprovement: document.querySelectorAll('textarea')[3].value,
            additionalResources: document.querySelectorAll('textarea')[4].value,
            suggestions: document.getElementById('suggestions').value
        };

        // Log the data to console
        console.log('Form Data:', formData);

        // Display success message
        alert('Form submitted successfully! Check the browser console for captured values.');
    }
});