document.addEventListener('DOMContentLoaded', () => {
    const fetchBtn = document.getElementById('fetch-btn');
    const responseBox = document.getElementById('api-response');

    if (fetchBtn && responseBox) {
        fetchBtn.addEventListener('click', async () => {
            // Update UI to show loading state
            fetchBtn.disabled = true;
            fetchBtn.textContent = 'Fetching...';
            responseBox.textContent = 'Requesting data from Flask server...';
            responseBox.style.color = '#94a3b8'; // Muted color

            try {
                // Call the Flask API endpoint
                const response = await fetch('/api/status');
                const data = await response.json();

                // Display the response
                setTimeout(() => {
                    responseBox.textContent = JSON.stringify(data, null, 2);
                    responseBox.style.color = '#10b981'; // Success green
                    fetchBtn.disabled = false;
                    fetchBtn.textContent = 'Check Server Status';
                }, 800); // Slight delay for better UX feel

            } catch (error) {
                console.error('Error fetching API:', error);
                responseBox.textContent = 'Error: Could not connect to the server. Make sure app.py is running.';
                responseBox.style.color = '#f43f5e'; // Error red
                fetchBtn.disabled = false;
                fetchBtn.textContent = 'Try Again';
            }
        });
    }

    // Scroll reveal logic (simple version)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .tech-item, .card').forEach(el => {
        observer.observe(el);
    });
});
