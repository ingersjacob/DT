import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import { createRoot } from 'react-dom/client';
import { connectPorts } from '../core/ports';
import { confirmDialog } from '../dialogs/dialogs';
import { showToast } from '../dialogs/toasts';
import { App } from './app';
import { saveTextFile } from './save-text-file';

connectPorts({
    notifyError: (message, title) => showToast('danger', message, title),
    notifyWarning: (message, title, stay) => showToast('warning', message, title, stay),
    notifySuccess: (message, title) => showToast('success', message, title),
    confirm: confirmDialog,
    saveTextFile,
});

createRoot(document.getElementById('root')!).render(<App />);
