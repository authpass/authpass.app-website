// Brevo answers a form post with bare JSON, so send it from here and show the
// result on the page. Nothing contacts Brevo before the visitor submits.
export function startNewsletter() {
    document.querySelectorAll<HTMLFormElement>('form.newsletter-form').forEach(form => {
        const status = form.querySelector<HTMLElement>('[role="status"]');
        const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        if (!status || !button) return;

        const show = (message: string, ok: boolean) => {
            status.textContent = message;
            status.classList.toggle('has-text-success-dark', ok);
            status.classList.toggle('has-text-danger-dark', !ok);
        };

        form.addEventListener('submit', async event => {
            event.preventDefault();
            button.disabled = true;
            try {
                const response = await fetch(form.action, {
                    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
                    body: new FormData(form)
                });
                const result = await response.json();
                if (result.errors?.EMAIL) {
                    show('Please check your email address and try again.', false);
                    return;
                }
                if (!response.ok || !result.success) throw new Error('Rejected');
                form.reset();
                show('Almost done! Please check your inbox and click the link to confirm.', true);
            } catch {
                show('Sorry, that did not work. Please try again later.', false);
            } finally {
                button.disabled = false;
            }
        });
    });
}
