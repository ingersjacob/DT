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

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const OpenIcon = () => (
    <Icon>
        <path d="M1.5 12.5v-9h4l1.5 2h7.5v7z" {...line} />
    </Icon>
);

export const AddIcon = () => (
    <Icon>
        <path d="M8 3v10M3 8h10" {...line} />
    </Icon>
);

export const SqlIcon = () => (
    <Icon>
        <path d="M5 4.5L1.5 8 5 11.5m6-7L14.5 8 11 11.5M9 3L7 13" {...line} />
    </Icon>
);

export const StarIcon = () => (
    <Icon>
        <path d="M8 1.8l1.9 4 4.4.5-3.3 3 .9 4.4L8 11.5l-3.9 2.2.9-4.4-3.3-3 4.4-.5z" {...line} />
    </Icon>
);

export const CloseIcon = () => (
    <Icon>
        <path d="M4 4l8 8m0-8l-8 8" {...line} />
    </Icon>
);

export const DoneIcon = () => (
    <Icon>
        <path d="M3.5 8.5l3 3 6-7" {...line} strokeWidth={2} />
    </Icon>
);
