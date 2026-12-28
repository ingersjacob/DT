import { useState, type Ref } from 'react';
import type { Customizer } from '../app/customizer';
import logo from '../assets/logotype.png';
import { t } from '../core/i18n';
import { run } from '../core/runtime';
import { Dropdown, TextInput } from './controls';

export function Menu({ customizer, ref }: { customizer: Customizer; ref: Ref<HTMLElement> }) {
    const [expanded, setExpanded] = useState(false);
    const isModelMode = customizer.isModelMode();
    const modes = [
        { label: t('UI_MENUS_DB_MODE_LABEL'), isActive: !isModelMode, onSelect: () => customizer.switchToDBMode() },
        { label: t('UI_MENUS_LANG_MODE_LABEL'), isActive: isModelMode, onSelect: () => customizer.switchToModelMode() },
    ];

    return (
        <nav className="navbar navbar-expand-md border-bottom" ref={ref} id="menu">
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
                            <div className="navbar-nav me-auto">
                                <Dropdown
                                    className="nav-link"
                                    label={t('UI_MENUS_FILE_LABEL')}
                                    items={[
                                        { label: t('UI_MENUS_OPEN_LABEL'), onSelect: () => customizer.openOpenFile() },
                                        { label: t('UI_MENUS_NEW_LABEL'), onSelect: () => customizer.openNewProject() },
                                        { label: t('UI_MENUS_SAVE_LABEL'), onSelect: () => customizer.save() },
                                        { label: t('UI_MENUS_SAVE_AS_LABEL'), onSelect: () => customizer.openSaveAs() },
                                    ]}
                                />
                                <Dropdown className="nav-link" label={t('UI_MENUS_MODE_LABEL')} items={modes} />
                                <Dropdown
                                    className="nav-link"
                                    label={t('UI_MENUS_ACTION_LABEL')}
                                    items={[
                                        {
                                            label: t('UI_MENUS_ACTION_ADD_TABLES_LABEL'),
                                            onSelect: () => customizer.openAddTables(),
                                            disabled: isModelMode,
                                        },
                                        {
                                            label: t('UI_MENUS_ACTION_ADD_COLUMNS_LABEL'),
                                            onSelect: () => customizer.openAddColumns(),
                                            disabled: isModelMode,
                                        },
                                        {
                                            label: t('UI_MENUS_ACTION_ADD_ENTITY_LABEL'),
                                            onSelect: () => customizer.openAddEntity(),
                                            disabled: !isModelMode,
                                        },
                                    ]}
                                />
                            </div>
                            <form
                                className="d-flex align-items-center gap-2"
                                role="search"
                                onSubmit={(event) => event.preventDefault()}
                            >
                                <TextInput
                                    aria-label={t('UI_MENUS_SEARCH_PLACEHOLDER')}
                                    placeholder={t('UI_MENUS_SEARCH_PLACEHOLDER')}
                                    value={customizer.query}
                                    onChange={(query) => {
                                        customizer.query = query;
                                        customizer.search();
                                    }}
                                />
                                <div className="btn-group btn-group-sm" role="group">
                                    {modes.map((mode) => (
                                        <button
                                            key={mode.label}
                                            type="button"
                                            className={`btn btn-outline-secondary ${mode.isActive ? 'active' : ''}`}
                                            aria-pressed={mode.isActive}
                                            onClick={() => run(mode.onSelect)}
                                        >
                                            {mode.label}
                                        </button>
                                    ))}
                                </div>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </nav>
    );
}
