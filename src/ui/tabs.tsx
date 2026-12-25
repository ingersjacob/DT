import { run } from '../core/runtime';

interface Tab {
    label: string;
    isActive: boolean;
    disabled: boolean;
    onSelect: () => void;
}

export const Tabs = ({ tabs }: { tabs: Tab[] }) => (
    <ul className="nav nav-pills nav-justified" role="tablist">
        {tabs.map((tab) => (
            <li key={tab.label} className="nav-item" role="presentation">
                <button
                    type="button"
                    role="tab"
                    className={`nav-link ${tab.isActive ? 'active' : ''}`}
                    aria-selected={tab.isActive}
                    disabled={tab.disabled}
                    onClick={() => run(tab.onSelect)}
                >
                    {tab.label}
                </button>
            </li>
        ))}
    </ul>
);
