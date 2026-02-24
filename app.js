// QuickPoll App Logic
document.addEventListener('DOMContentLoaded', function() {
    const pollCreator = document.getElementById('pollCreator');
    const pollResult = document.getElementById('pollResult');
    const createPollBtn = document.getElementById('createPoll');
    const addOptionBtn = document.getElementById('addOption');
    const optionsContainer = document.getElementById('optionsContainer');
    const createAnotherBtn = document.getElementById('createAnother');
    const copyLinkBtn = document.getElementById('copyLink');
    const pollLinkInput = document.getElementById('pollLink');

    let optionCount = 2;

    // Add option functionality
    addOptionBtn.addEventListener('click', function() {
        optionCount++;
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-input';
        optionDiv.innerHTML = `
            <input type="text" placeholder="Option ${optionCount}" class="input-field option-field">
            <button class="btn-remove">×</button>
        `;
        
        optionsContainer.appendChild(optionDiv);
        
        // Add remove functionality
        const removeBtn = optionDiv.querySelector('.btn-remove');
        removeBtn.addEventListener('click', function() {
            optionDiv.remove();
            updateRemoveButtons();
        });

        updateRemoveButtons();
    });

    // Update visibility of remove buttons
    function updateRemoveButtons() {
        const allOptions = document.querySelectorAll('.option-input');
        allOptions.forEach((option, index) => {
            const removeBtn = option.querySelector('.btn-remove');
            if (allOptions.length <= 2) {
                removeBtn.style.visibility = 'hidden';
            } else {
                removeBtn.style.visibility = 'visible';
            }
        });
    }

    // Create poll functionality
    createPollBtn.addEventListener('click', function() {
        const question = document.getElementById('pollQuestion').value.trim();
        const options = Array.from(document.querySelectorAll('.option-field'))
            .map(input => input.value.trim())
            .filter(value => value !== '');
        const duration = document.getElementById('pollDuration').value;
        const multipleChoice = document.getElementById('multipleChoice').checked;

        // Validation
        if (!question) {
            alert('Please enter a poll question');
            return;
        }

        if (options.length < 2) {
            alert('Please enter at least 2 options');
            return;
        }

        // Generate poll ID (in real app, this would come from backend)
        const pollId = generatePollId();
        const pollUrl = `${window.location.origin}/poll/${pollId}`;

        // Store poll data (in real app, this would go to backend)
        const pollData = {
            id: pollId,
            question: question,
            options: options,
            duration: duration,
            multipleChoice: multipleChoice,
            createdAt: new Date().toISOString(),
            votes: {}
        };

        // For demo purposes, store in localStorage
        localStorage.setItem(`poll_${pollId}`, JSON.stringify(pollData));

        // Show result screen
        pollLinkInput.value = pollUrl;
        pollCreator.style.display = 'none';
        pollResult.style.display = 'block';

        // Scroll to result
        pollResult.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Generate QR code (simplified visual)
        generateQRCode(pollUrl);
    });

    // Copy link functionality
    copyLinkBtn.addEventListener('click', function() {
        pollLinkInput.select();
        document.execCommand('copy');
        
        const originalText = copyLinkBtn.innerHTML;
        copyLinkBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.5 5L7 14.5L3 10.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Copied!
        `;
        
        setTimeout(() => {
            copyLinkBtn.innerHTML = originalText;
        }, 2000);
    });

    // Create another poll
    createAnotherBtn.addEventListener('click', function() {
        // Reset form
        document.getElementById('pollQuestion').value = '';
        document.querySelectorAll('.option-field').forEach(input => input.value = '');
        document.getElementById('pollDuration').value = '60';
        document.getElementById('multipleChoice').checked = false;

        // Show creator
        pollResult.style.display = 'none';
        pollCreator.style.display = 'block';

        // Scroll to creator
        pollCreator.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Generate poll ID
    function generatePollId() {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let id = '';
        for (let i = 0; i < 8; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    // Generate QR code (simplified visual representation)
    function generateQRCode(url) {
        const qrCode = document.getElementById('qrCode');
        // In a real app, you'd use a QR code library like qrcode.js
        // For now, we'll keep the visual placeholder
        
        // Add a simple data attribute for potential future enhancement
        qrCode.setAttribute('data-url', url);
    }

    // Initialize remove button visibility
    updateRemoveButtons();
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add subtle parallax effect to hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled * 0.002);
    }
});
