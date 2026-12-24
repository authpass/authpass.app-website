// The AuthPass app opens this page when someone pairs Chrome. The extension
// lets only authpass.app find it. When it is in this Chrome profile, go
// straight to its pairing page. Otherwise the page explains the steps.
// The extension and the store link to #download for the app, so stay there.
const page = '/docs/chrome-autofill/';
const extension = 'chrome-extension://ihihmaghjcnhlgihikkiopeikigoicli/';

export function openExtension() {
    if (location.pathname !== page) return;
    const connect = async () => {
        if (location.hash === '#download') return;
        try {
            await fetch(extension + 'icon16.png');
        } catch {
            return;
        }
        location.replace(extension + 'pair.html');
    };
    void connect();
    window.addEventListener('focus', () => void connect());
}
