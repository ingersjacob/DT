import { useState } from 'react';
import type { Customizer } from '../app/customizer';
import { t } from '../core/i18n';
import { run } from '../core/runtime';
import { Button } from './controls';
import { CloseIcon } from './icons';

const CLOSED = 'web-customizer.hints-closed';

// The browser can refuse to remember things. The hints then come back after a reload.
const wereClosed = () => {
    try {
        return localStorage.getItem(CLOSED) !== null;
    } catch {
        return false;
    }
};
const rememberClosed = () => {
    try {
        localStorage.setItem(CLOSED, 'yes');
    } catch {
        // See above.
    }
};

/** Says what to do with an empty diagram, and how to work with one that is not empty. */
export function DiagramHelp({ customizer }: { customizer: Customizer }) {
    const [closed, setClosed] = useState(wereClosed);

    if (customizer.isDiagramEmpty()) {
        const isDb = customizer.isDBMode();
        return (
            <div className="empty-diagram">
                <h2 className="h5">{t(isDb ? 'UI_EMPTY_DB_TITLE' : 'UI_EMPTY_LANG_TITLE')}</h2>
                <p>{t(isDb ? 'UI_EMPTY_DB_TEXT' : 'UI_EMPTY_LANG_TEXT')}</p>
                <Button kind="primary" onClick={() => (isDb ? customizer.openAddTables() : customizer.openAddEntity())}>
                    {t(isDb ? 'UI_EMPTY_DB_BUTTON' : 'UI_EMPTY_LANG_BUTTON')}
                </Button>
            </div>
        );
    }
    if (closed) {
        return null;
    }
    return (
        <div className="hints">
            {t('UI_HINTS')}
            <button
                type="button"
                aria-label={t('UI_HINTS_CLOSE')}
                title={t('UI_HINTS_CLOSE')}
                onClick={() => {
                    rememberClosed();
                    setClosed(true);
                }}
            >
                <CloseIcon />
            </button>
        </div>
    );
}

export const ZoomButtons = ({ customizer }: { customizer: Customizer }) => (
    <div id="button-menu" className="btn-group" role="group" aria-label={t('UI_ZOOM_LABEL')}>
        <button
            type="button"
            className="btn btn-outline-dark"
            title={t('UI_ZOOM_IN')}
            onClick={() => run(() => customizer.zoomIn())}
        >
            <span aria-hidden="true">+</span>
            <span className="visually-hidden">{t('UI_ZOOM_IN')}</span>
        </button>
        <button
            type="button"
            className="btn btn-outline-dark"
            title={t('UI_ZOOM_OUT')}
            onClick={() => run(() => customizer.zoomOut())}
        >
            <span aria-hidden="true">−</span>
            <span className="visually-hidden">{t('UI_ZOOM_OUT')}</span>
        </button>
        <button
            type="button"
            className="btn btn-outline-dark"
            title={t('UI_FIT_HELP')}
            onClick={() => run(() => customizer.zoomFit())}
        >
            {t('UI_FIT_BUTTON')}
        </button>
    </div>
);
