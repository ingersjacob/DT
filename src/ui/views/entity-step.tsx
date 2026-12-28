import type { ReactNode } from 'react';
import { t, type TextKey } from '../../core/i18n';

interface StepProps {
    question: TextKey;
    text?: TextKey;
    example?: string;
    children: ReactNode;
}

/** One step of the entity window: a question, what it is about, and the fields to answer it. */
export const Step = ({ question, text, example, children }: StepProps) => (
    <>
        <h3 className="h5">{t(question)}</h3>
        {text && (
            <p className="step-explanation">
                {t(text)}
                {example && (
                    <span className="d-block mt-1">
                        <strong>{t('ENTITY_EXAMPLE')}</strong> {example}
                    </span>
                )}
            </p>
        )}
        {children}
    </>
);

/** Below buttons that are easily forgotten. */
export const NotKept = () => <p className="text-secondary small mt-1 mb-0">{t('ENTITY_NOT_KEPT')}</p>;
