import { startAnalytics } from './analytics';
import { openExtension } from './chrome';
import { startDownload } from './download';
import { startHeader } from './header';
import { startHelp } from './help';
import { startHome } from './home';
import { startNewsletter } from './newsletter';

function init() {
    startHeader();
    startHome();
    startDownload();
    startHelp();
    startNewsletter();
    startAnalytics();
    openExtension();
}

if (document.readyState !== 'loading') {
    init();
} else {
    document.addEventListener('DOMContentLoaded', init);
}

