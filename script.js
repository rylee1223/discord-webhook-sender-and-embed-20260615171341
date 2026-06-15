/**
 * Discord Webhook Sender – Vanilla JavaScript
 * Handles UI interactions, builds payloads, and sends POST requests.
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('webhook-form');
    const embedToggle = document.getElementById('embed-toggle');
    const embedFields = document.getElementById('embed-fields');
    const themeToggle = document.getElementById('theme-toggle');
    const responseOutput = document.getElementById('response-output');
    const sendButton = document.getElementById('send-button');
    const spinner = sendButton.querySelector('.spinner');

    // -------------------------------------------------
    // Theme handling (dark default, toggleable)
    // -------------------------------------------------
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
    setTheme(currentTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = document.documentElement.classList.contains('light-theme') ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        if (theme === 'light') {
            document.documentElement.classList.add('light-theme');
            themeToggle.textContent = '☀️';
        } else {
            document.documentElement.classList.remove('light-theme');
            themeToggle.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    }

    // -------------------------------------------------
    // Show/hide embed fields
    // -------------------------------------------------
    embedToggle.addEventListener('change', () => {
        embedFields.classList.toggle('hidden', !embedToggle.checked);
    });

    // -------------------------------------------------
    // Form submission
    // -------------------------------------------------
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearResponse();

        // Basic validation
        const webhookUrl = form.webhookUrl.value.trim();
        if (!webhookUrl) {
            showError('Webhook URL is required.');
            return;
        }

        // Disable UI while request is in flight
        toggleLoading(true);

        // Build JSON payload
        const payload = {};

        // Optional username & avatar
        if (form.username.value.trim()) payload.username = form.username.value.trim();
        if (form.avatarUrl.value.trim()) payload.avatar_url = form.avatarUrl.value.trim();

        // Message content
        if (form.content.value.trim()) payload.content = form.content.value.trim();

        // Embed handling
        if (embedToggle.checked) {
            const embed = {};

            if (form.embedTitle.value.trim()) embed.title = form.embedTitle.value.trim();
            if (form.embedDescription.value.trim()) embed.description = form.embedDescription.value.trim();
            if (form.embedUrl.value.trim()) embed.url = form.embedUrl.value.trim();
            if (form.embedColor.value.trim()) {
                const hex = form.embedColor.value.trim().replace('#', '');
                if (/^[0-9a-fA-F]{6}$/.test(hex)) {
                    embed.color = parseInt(hex, 16);
                } else {
                    showError('Embed color must be a valid 6‑digit hex code.');
                    toggleLoading(false);
                    return;
                }
            }
            if (form.embedImage.value.trim()) embed.image = { url: form.embedImage.value.trim() };
            if (form.embedThumbnail.value.trim()) embed.thumbnail = { url: form.embedThumbnail.value.trim() };
            if (form.embedFooter.value.trim()) {
                embed.footer = { text: form.embedFooter.value.trim() };
                if (form.embedFooterIcon.value.trim()) {
                    embed.footer.icon_url = form.embedFooterIcon.value.trim();
                }
            }
            if (document.getElementById('embed-timestamp').checked) {
                embed.timestamp = new Date().toISOString();
            }

            if (Object.keys(embed).length > 0) {
                payload.embeds = [embed];
            }
        }

        // -----------------------------------------------------------------
        // Send the payload – note: Discord blocks cross‑origin requests.
        // This will work when the page is served from a server that bypasses
        // CORS (e.g., a simple Node proxy) or when the user disables CORS
        // in the browser for testing.
        // -----------------------------------------------------------------
        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                showSuccess('Message sent successfully!');
                form.reset();
                embedFields.classList.add('hidden');
                embedToggle.checked = false;
            } else {
                const errorText = await response.text();
                showError(`Error ${response.status}: ${errorText || response.statusText}`);
            }
        } catch (err) {
            showError(`Network error: ${err.message}`);
        } finally {
            toggleLoading(false);
        }
    });

    // -------------------------------------------------
    // UI helper functions
    // -------------------------------------------------
    function toggleLoading(isLoading) {
        sendButton.disabled = isLoading;
        spinner.classList.toggle('hidden', !isLoading);
    }

    function showSuccess(message) {
        responseOutput.textContent = message;
        responseOutput.className = 'success';
    }

    function showError(message) {
        responseOutput.textContent = message;
        responseOutput.className = 'error';
    }

    function clearResponse() {
        responseOutput.textContent = '';
        responseOutput.className = '';
    }
});