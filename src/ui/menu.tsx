import { useState, type Ref } from 'react';
import type { Customizer } from '../app/customizer';
import logo from '../assets/logotype.png';
import { t } from '../core/i18n';
import { run } from '../core/runtime';
import { Button, Dropdown, TextInput } from './controls';
import { AddIcon } from './icons';

export function Menu({ customizer, ref }: { customizer: Customizer; ref: Ref<HTMLElement> }) {
    const [expanded, setExpanded] = useState(false);
    const isModelMode = customizer.isModelMode();

    return (
        <header ref={ref} id="menu">
            <nav className="navbar navbar-expand-lg">
                <div className="container-fluid">
                    <span className="navbar-brand">
                        <img className="logo" src={logo} alt="Web Customizer" />
                    </span>
                    {customizer.hasProject && (
                        <>
                            <button
                                type="button"
                                className="navbar-toggler"
                                aria-expanded={expanded}
                                aria-label={t('UI_MENUS_TOGGLE_NAV_LABEL')}
                                onClick={() => setExpanded(!expanded)}
                            >
                                <span className="navbar-toggler-icon" />
                            </button>
                            <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`}>
                                <Toolbar customizer={customizer} />
                            </div>
                        </>
                    )}
                </div>
            </nav>
            {customizer.hasProject && (
                <div className="view-explanation">
                    <strong>{t(isModelMode ? 'UI_MENUS_LANG_MODE_LABEL' : 'UI_MENUS_DB_MODE_LABEL')}</strong>
                    {t(isModelMode ? 'UI_LANG_MODE_EXPLANATION' : 'UI_DB_MODE_EXPLANATION')}
                    {isModelMode && <Legend />}
                </div>
            )}
        </header>
    );
}

const LEGEND = [
    { label: t('DIRECTIVE_ENTITY_TERMS_NOUN_LABEL'), shape: <ellipse className="eshp eshp_noun" rx="62" ry="32" /> },
    {
        label: t('DIRECTIVE_ENTITY_TERMS_VERB_LABEL'),
        shape: <polygon className="eshp eshp_verb" points="-58,0 -34,-36 34,-36 58,0 34,36 -34,36" />,
    },
    {
        label: t('DIRECTIVE_ENTITY_TERMS_ADJECTIVE_LABEL'),
        shape: <polygon className="eshp eshp_adj" points="-50,36 0,-42 50,36" />,
    },
    {
        label: t('DIRECTIVE_ENTITY_TERMS_PROPER_NAME_LABEL'),
        shape: <path className="eshp eshp_name" d="M-60,-32L-60,32L28,32Q92,0,28,-32Z" />,
    },
    { label: t('UI_LEGEND_EMPTY'), shape: <circle className="eshp eshp_empty" r="36" /> },
];

const Legend = () => (
    <ul className="legend" aria-label={t('UI_LEGEND_LABEL')}>
        {LEGEND.map(({ label, shape }) => (
            <li key={label}>
                <svg viewBox="-65 -40 130 80" aria-hidden="true">
                    {shape}
                </svg>
                {label}
            </li>
        ))}
    </ul>
);

function Toolbar({ customizer }: { customizer: Customizer }) {
    const isModelMode = customizer.isModelMode();
    const views = [
        { label: t('UI_MENUS_DB_MODE_LABEL'), isActive: !isModelMode, onSelect: () => customizer.switchToDBMode() },
        { label: t('UI_MENUS_LANG_MODE_LABEL'), isActive: isModelMode, onSelect: () => customizer.switchToModelMode() },
    ];

    return (
        <div className="toolbar">
            <Dropdown
                className="btn btn-outline-dark"
                label={t('UI_MENUS_FILE_LABEL')}
                items={[
                    { label: t('UI_MENUS_OPEN_LABEL'), onSelect: () => customizer.openOpenFile() },
                    { label: t('UI_MENUS_NEW_LABEL'), onSelect: () => customizer.openNewProject() },
                    { label: t('UI_MENUS_SAVE_LABEL'), onSelect: () => customizer.save() },
                    { label: t('UI_MENUS_SAVE_AS_LABEL'), onSelect: () => customizer.openSaveAs() },
                ]}
            />
            <Button onClick={() => customizer.save()}>{t('UI_MENUS_SAVE_LABEL')}</Button>

            <div className="view-switch" role="group" aria-label={t('UI_MENUS_MODE_LABEL')}>
                {views.map((view) => (
                    <button key={view.label} type="button" aria-pressed={view.isActive} onClick={() => run(view.onSelect)}>
                        {view.label}
                    </button>
                ))}
            </div>

            {isModelMode ? (
                <Button kind="primary" onClick={() => customizer.openAddEntity()}>
                    <AddIcon />
                    {t('UI_MENUS_ACTION_ADD_ENTITY_LABEL')}
                </Button>
            ) : (
                <>
                    <Button kind="primary" onClick={() => customizer.openAddTables()}>
                        <AddIcon />
                        {t('UI_MENUS_ACTION_ADD_TABLES_LABEL')}
                    </Button>
                    <Button disabled={customizer.isDiagramEmpty()} onClick={() => customizer.openAddColumns()}>
                        <AddIcon />
                        {t('UI_MENUS_ACTION_ADD_COLUMNS_LABEL')}
                    </Button>
                </>
            )}

            <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
                <TextInput
                    aria-label={t('UI_MENUS_SEARCH_PLACEHOLDER')}
                    placeholder={t('UI_MENUS_SEARCH_PLACEHOLDER')}
                    value={customizer.query}
                    onChange={(query) => {
                        customizer.query = query;
                        customizer.search();
                    }}
                />
            </form>
        </div>
    );
}
