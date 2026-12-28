import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Customizer } from '../app/customizer';
import { t } from '../core/i18n';
import { getVersion, run, subscribe } from '../core/runtime';
import { getDialogs } from '../dialogs/dialogs';
import { DialogFrame } from './dialog-frame';
import { Menu } from './menu';
import { StartScreen } from './start-screen';
import { Toasts } from './toasts';
import { dialogViews } from './views';

export function App() {
    // The dialog models are plain objects, so everything is drawn again after each action.
    useSyncExternalStore(subscribe, getVersion);

    const [customizer] = useState(() => new Customizer());
    const menu = useRef<HTMLElement>(null);
    const modelCanvas = useRef<HTMLDivElement>(null);
    const dbCanvas = useRef<HTMLDivElement>(null);
    useEffect(() => customizer.attach(menu.current!, modelCanvas.current!, dbCanvas.current!), [customizer]);

    const dialogs = getDialogs();
    return (
        <>
            <Menu ref={menu} customizer={customizer} />
            <main>
                <div className="canvas" id="main-model-canvas" ref={modelCanvas} hidden={!customizer.isModelMode()} />
                {/* Always shown, below the model canvas in model mode: tables can only be measured while they are visible. */}
                <div className="canvas" id="main-db-canvas" ref={dbCanvas} />
                {!customizer.hasProject && <StartScreen customizer={customizer} />}
            </main>
            {customizer.hasProject && (
                <div id="button-menu">
                    <button type="button" className="btn btn-light border" onClick={() => run(() => customizer.zoomFit())}>
                        {t('UI_FIT_BUTTON')}
                    </button>
                </div>
            )}
            {dialogs.map((dialog, index) => {
                const View = dialogViews[dialog.kind];
                return (
                    <DialogFrame key={dialog.id} dialog={dialog}>
                        <View dialog={dialog.model} />
                        {/* Messages have to be inside the top dialog, or its backdrop would cover them. */}
                        {index === dialogs.length - 1 && <Toasts />}
                    </DialogFrame>
                );
            })}
            {dialogs.length === 0 && <Toasts />}
        </>
    );
}
