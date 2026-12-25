import { t } from '../core/i18n';
import { getToasts, removeToast } from '../dialogs/toasts';

export const Toasts = () => (
    <div className="toasts" role="status">
        {getToasts().map((toast) => (
            <div key={toast.id} className={`toast show text-bg-${toast.kind}`} onClick={() => removeToast(toast.id)}>
                <div className="toast-body">
                    {toast.title && <strong className="d-block">{toast.title}</strong>}
                    {toast.message}
                    {toast.stay && <em className="d-block mt-2">{t('TOAST_CLOSE')}</em>}
                </div>
            </div>
        ))}
    </div>
);
