import type { ReactNode } from 'react';
import type { Customizer } from '../app/customizer';
import example from '../assets/example.a05?raw';
import { CONSTANTS } from '../core/data/constants';
import { emit } from '../core/events';
import { t } from '../core/i18n';
import { guard, run } from '../core/runtime';
import { OpenFileDialog } from '../dialogs/project-dialogs';
import { AddIcon, OpenIcon, SqlIcon, StarIcon } from './icons';

const EVENT = CONSTANTS.APP.EVENT;

/** Shown over the diagrams until there is a project. */
export const StartScreen = ({ customizer }: { customizer: Customizer }) => (
    <div className="start-screen">
        <h1>{t('UI_START_TITLE')}</h1>
        <p className="lead">{t('UI_START_INTRODUCTION')}</p>
        <div className="start-choices">
            <label className="start-choice start-choice-main">
                <ChoiceText icon={<OpenIcon />} title={t('UI_START_OPEN')} text={t('UI_START_OPEN_TEXT')} />
                <input
                    type="file"
                    className="visually-hidden"
                    onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                            guard(() => new OpenFileDialog(() => {}).readFile(file));
                            event.target.value = ''; // so that the same file can be chosen again
                        }
                    }}
                />
            </label>
            <Choice
                icon={<AddIcon />}
                title={t('UI_START_EMPTY')}
                text={t('UI_START_EMPTY_TEXT')}
                onClick={() => emit(EVENT.DB_MODEL_INITIALIZED, [])}
            />
            <Choice
                icon={<SqlIcon />}
                title={t('UI_START_SQL')}
                text={t('UI_START_SQL_TEXT')}
                onClick={() => customizer.openNewProject()}
            />
            <Choice
                icon={<StarIcon />}
                title={t('UI_START_EXAMPLE')}
                text={t('UI_START_EXAMPLE_TEXT')}
                onClick={() => emit(EVENT.FILE_READ, 'example.a05', example)}
            />
        </div>
        <p className="small mb-0">{t('UI_START_PRIVACY')}</p>
    </div>
);

interface ChoiceTextProps {
    icon: ReactNode;
    title: string;
    text: string;
}

const Choice = ({ onClick, ...props }: ChoiceTextProps & { onClick: () => void }) => (
    <button type="button" className="start-choice" onClick={() => run(onClick)}>
        <ChoiceText {...props} />
    </button>
);

const ChoiceText = ({ icon, title, text }: ChoiceTextProps) => (
    <>
        <span className="start-icon">{icon}</span>
        <span>
            <strong>{title}</strong>
            <span className="start-text">{text}</span>
        </span>
    </>
);
