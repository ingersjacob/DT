const Icon = ({ children }: { children: React.ReactNode }) => (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
        {children}
    </svg>
);

const ring = <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />;

export const RemoveIcon = () => (
    <Icon>
        {ring}
        <path d="M5.5 5.5l5 5m0-5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </Icon>
);

/** An entity that is a subclass. */
export const SubclassIcon = () => (
    <Icon>
        {ring}
        <path d="M8 1.5a6.5 6.5 0 010 13z" fill="currentColor" />
    </Icon>
);

/** An entity that is an instance. */
export const InstanceIcon = () => (
    <Icon>
        {ring}
        <circle cx="8" cy="8" r="3" fill="currentColor" />
    </Icon>
);
