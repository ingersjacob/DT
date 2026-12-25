/** Word types, phrases, relationship templates and the class tree. The class tree is extended at run time. */
export const LANGUAGE: any = {
    DEPENDENCY: {
        SUBSET: 'subset',
        SUPERSET: 'superset',
    },
    WORD_TYPE: {
        VERB: 'verb',
        NOUN: 'noun',
        ADJECTIVE: 'adj',
        PROPER_NAME: 'name',
    },
    COMPOUND_TERM_TYPE: {
        ADJECTIVE_NOUN: 'adjective_noun',
        NOUN_NOUN: 'noun_noun',
        ADJECTIVE_NAME: 'adjective_name',
        NAME_NOUN: 'name_noun',
        NOUN_NAME: 'noun_name',
        ADJECTIVE_NOUN_NOUN: 'adjective_noun_noun',
        SINGLE_NOUN: 'single_noun',
    },
    RELATIONSHIP_TYPE: {
        CLASSIFICATION_ONLY: 'classification_only',
        CLASSIFICATION: 'classification',
        SYNTAX: 'syntax',
    },
    ENTITY_CLASSIFICATION: {
        SUBCLASS: 'subclass',
        INSTANCE: 'instance',
        COMPOSITE: 'composite',
    },
    PHRASE_COMBINATIONS: {
        FOR_ONE: [
            {
                name: 'a',
                template: '%s something',
                sorter: (list: any) => {
                    return [list[0]];
                },
            },
        ],
        FOR_TWO: [
            {
                name: 'a + b',
                template: '%s something %s something',
                sorter: (list: any) => {
                    return [list[0], list[1]];
                },
            },
            {
                name: 'a / b',
                template: '%s / %s something',
                sorter: (list: any) => {
                    return [list[0], list[1]];
                },
            },
        ],
        FOR_THREE: [
            {
                name: 'a / b + c',
                template: '%s / %s something %s something',
                sorter: (list: any) => {
                    return [list[0], list[1], list[2]];
                },
            },
            {
                name: 'a / c + b',
                template: '%s / %s something %s something',
                sorter: (list: any) => {
                    return [list[0], list[2], list[1]];
                },
            },
            {
                name: 'c / b + a',
                template: '%s / %s something %s something',
                sorter: (list: any) => {
                    return [list[2], list[1], list[0]];
                },
            },
        ],
        FOR_FOUR: [
            {
                name: 'a / b + c / d',
                template: '%s / %s something %s / %s something',
                sorter: (list: any) => {
                    return [list[0], list[1], list[2], list[3]];
                },
            },
            {
                name: 'a / c + b / d',
                template: '%s / %s something %s / %s something',
                sorter: (list: any) => {
                    return [list[0], list[2], list[1], list[3]];
                },
            },
            {
                name: 'a / d + b / c',
                template: '%s / %s something %s / %s something',
                sorter: (list: any) => {
                    return [list[0], list[3], list[1], list[2]];
                },
            },
        ],
    },
    EN: {
        VERB_PHRASES: [
            {
                name: 'who',
                text: 'Who %s',
                code: ['ni', 'npz', 'npp'],
                sorter: (word: any) => {
                    return [word];
                },
                alternatives: 4,
            },
            {
                name: 'whowhat',
                text: 'Who %s what',
                code: ['na', 'nap'],
                sorter: (word: any) => {
                    return [word];
                },
                alternatives: 2,
            },
            {
                name: 'whowhatwhom',
                text: 'Who %s what to whom / who %s whom what',
                code: ['nda', 'ndap'],
                sorter: (word: any) => {
                    return [word, word];
                },
                alternatives: 2,
            },
            {
                name: 'whowhomwhom',
                text: 'Who %s whom whom / who %s what what',
                code: ['naa'],
                sorter: (word: any) => {
                    return [word, word];
                },
            },
        ],

        PREPOSITIONS: [
            {
                name: 'about',
                text: '%s about something',
                code: 41,
            },
            {
                name: 'above',
                text: '%s above something',
                code: 1,
            },
            {
                name: 'according to',
                text: '%s according to something',
                code: 32,
            },
            {
                name: 'across',
                text: '%s across something',
                code: 3,
            },
            {
                name: 'after',
                text: '%s after something',
                code: 33,
            },
            {
                name: 'against',
                text: '%s against something',
                code: 4,
            },
            {
                name: 'ahead of',
                text: '%s ahead of something',
                code: 7,
            },
            {
                name: 'among',
                text: '%s among something',
                code: 9,
            },
            {
                name: 'apart from',
                text: '%s apart from something',
                code: 11,
            },
            {
                name: 'around',
                text: '%s around something',
                code: 13,
            },
            {
                name: 'as',
                text: '%s as something',
                code: 26,
            },
            {
                name: 'aside from',
                text: '%s aside from something',
                code: 15,
            },
            {
                name: 'at',
                text: '%s at something',
                code: 29,
            },
            {
                name: 'away from',
                text: '%s away from something',
                code: 17,
            },
            {
                name: 'before',
                text: '%s before something',
                code: 16,
            },
            {
                name: 'behind',
                text: '%s behind something',
                code: 5,
            },
            {
                name: 'below',
                text: '%s below something',
                code: 46,
            },
            {
                name: 'beneath',
                text: '%s beneath something',
                code: 43,
            },
            {
                name: 'beside',
                text: '%s beside something',
                code: 42,
            },
            {
                name: 'between',
                text: '%s between something',
                code: 18,
            },
            {
                name: 'beyond',
                text: '%s beyond something',
                code: 39,
            },
            {
                name: 'by',
                text: '%s by something',
                code: 24,
            },
            {
                name: 'by way of',
                text: '%s by way of something',
                code: 49,
            },
            {
                name: 'concerning',
                text: '%s concerning something',
                code: 40,
            },
            {
                name: 'down',
                text: '%s down something',
                code: 50,
            },
            {
                name: 'during',
                text: '%s during something',
                code: 44,
            },
            {
                name: 'except',
                text: '%s except something',
                code: 51,
            },
            {
                name: 'excluding',
                text: '%s excluding something',
                code: 52,
            },
            {
                name: 'for',
                text: '%s for something',
                code: 22,
            },
            {
                name: 'from',
                text: '%s from something',
                code: 28,
            },
            {
                name: 'in',
                text: '%s in something',
                code: 8,
            },
            {
                name: 'including',
                text: '%s including something',
                code: 53,
            },
            {
                name: 'inside',
                text: '%s inside something',
                code: 38,
            },
            {
                name: 'into',
                text: '%s into something',
                code: 6,
            },
            {
                name: 'like',
                text: '%s like something',
                code: 54,
            },
            {
                name: 'near',
                text: '%s near something',
                code: 55,
            },
            {
                name: 'next to',
                text: '%s next to something',
                code: 10,
            },
            {
                name: 'of',
                text: '%s of something',
                code: 35,
            },
            {
                name: 'off',
                text: '%s off something',
                code: 56,
            },
            {
                name: 'on',
                text: '%s on something',
                code: 2,
            },
            {
                name: 'onto',
                text: '%s onto something',
                code: 57,
            },
            {
                name: 'opposite',
                text: '%s opposite something',
                code: 31,
            },
            {
                name: 'out',
                text: '%s out something',
                code: 58,
            },
            {
                name: 'outside',
                text: '%s outside something',
                code: 37,
            },
            {
                name: 'over',
                text: '%s over something',
                code: 12,
            },
            {
                name: 'per',
                text: '%s per something',
                code: 59,
            },
            {
                name: 'since',
                text: '%s since something',
                code: 34,
            },
            {
                name: 'starting',
                text: '%s starting something',
                code: 27,
            },
            {
                name: 'through',
                text: '%s through something',
                code: 20,
            },
            {
                name: 'to',
                text: '%s to something',
                code: 36,
            },
            {
                name: 'toward',
                text: '%s toward something',
                code: 23,
            },
            {
                name: 'under',
                text: '%s under something',
                code: 14,
            },
            {
                name: 'until',
                text: '%s until something',
                code: 19,
            },
            {
                name: 'up to',
                text: '%s up to something',
                code: 25,
            },
            {
                name: 'versus',
                text: '%s versus something',
                code: 61,
            },
            {
                name: 'via',
                text: '%s via something',
                code: 45,
            },
            {
                name: 'with',
                text: '%s with something',
                code: 48,
            },
            {
                name: 'within',
                text: '%s within something',
                code: 30,
            },
            {
                name: 'without',
                text: '%s without something',
                code: 47,
            },
        ],

        VERB_ALT_PHRASES: [
            {
                id: 'hw',
                text: 'who {1}',
            },
            {
                id: 'hww',
                text: 'who {1} what',
            },
            {
                id: 'hwwtw',
                text: 'who {1} what to whom / who {1} whom what',
            },
            {
                id: 'hwww',
                text: 'who {1} whom whom / who {1} what what',
            },
        ],

        CLASSES: [
            {
                name: 'thing',
                displayName: 'Thing',
                children: [
                    { name: 'address', displayName: 'Address' },
                    { name: 'event', displayName: 'Event' },
                    { name: 'identifier', displayName: 'Identifier' },
                    { name: 'institution', displayName: 'Institution' },
                    { name: 'material_thing', displayName: 'Material thing' },
                    { name: 'name', displayName: 'Name' },
                    {
                        name: 'number',
                        displayName: 'Number',
                        children: [{ name: 'quantity', displayName: 'Quantity' }],
                    },
                    { name: 'person', displayName: 'Person' },
                    { name: 'place', displayName: 'Place' },
                    {
                        name: 'property',
                        displayName: 'Property',
                        children: [
                            {
                                name: 'quantified_property',
                                displayName: 'Quantified property',
                                children: [
                                    { name: 'age', displayName: 'Age' },
                                    { name: 'area', displayName: 'Area' },
                                    { name: 'depth', displayName: 'Depth' },
                                    { name: 'duration', displayName: 'Duration' },
                                    { name: 'height', displayName: 'Height' },
                                    { name: 'length', displayName: 'Length' },
                                    { name: 'price', displayName: 'Price' },
                                    { name: 'size', displayName: 'Size' },
                                    { name: 'value', displayName: 'Value' },
                                    { name: 'volume', displayName: 'Volume' },
                                    { name: 'weight', displayName: 'Weight' },
                                    { name: 'width', displayName: 'Width' },
                                ],
                            },
                        ],
                    },
                    {
                        name: 'time',
                        displayName: 'Time',
                        children: [
                            { name: 'date', displayName: 'Time-Date' },
                            { name: 'period', displayName: 'Time-Period' },
                            { name: 'timestamp', displayName: 'Time-Timestamp' },
                        ],
                    },
                    {
                        name: 'uom',
                        displayName: 'Unit-of-Measure',
                        children: [
                            {
                                name: 'currency',
                                displayName: 'Currency',
                                children: [
                                    { name: 'cent', displayName: 'Cent' },
                                    { name: 'dollar', displayName: 'Dollar' },
                                    { name: 'p', displayName: 'Penny' },
                                    { name: 'pound', displayName: 'Pound' },
                                ],
                            },
                            { name: 'uom_age', displayName: 'Age' },
                            {
                                name: 'uom_area',
                                displayName: 'Area',
                                children: [
                                    { name: 'acre', displayName: 'Acre' },
                                    { name: 'cm2', displayName: 'Square Centimeter' },
                                    { name: 'km2', displayName: 'Square Kilometer' },
                                    { name: 'm2', displayName: 'Square Meter' },
                                    { name: 'mi2', displayName: 'Square Mile' },
                                ],
                            },
                            {
                                name: 'uom_duration',
                                displayName: 'Duration',
                                children: [
                                    { name: 'century', displayName: 'Century' },
                                    { name: 'day', displayName: 'Day' },
                                    { name: 'h', displayName: 'Hour' },
                                    { name: 'min', displayName: 'Minute' },
                                    { name: 'month', displayName: 'Month' },
                                    { name: 'sec', displayName: 'Second' },
                                    { name: 'year', displayName: 'Year' },
                                ],
                            },
                            {
                                name: 'uom_length',
                                displayName: 'Length',
                                children: [
                                    { name: 'cm', displayName: 'Centimeter' },
                                    { name: 'ft', displayName: 'Feet' },
                                    { name: 'inch', displayName: 'Inch' },
                                    { name: 'km', displayName: 'Kilometer' },
                                    { name: 'm', displayName: 'Meter' },
                                    { name: 'mi', displayName: 'Mile' },
                                    { name: 'mm', displayName: 'Millimeter' },
                                    { name: 'Yd', displayName: 'Yard' },
                                ],
                            },
                            {
                                name: 'uom_volume',
                                displayName: 'Volume',
                                children: [
                                    { name: 'cm3', displayName: 'Cubic Centimeter' },
                                    { name: 'm3', displayName: 'Cubic Meter' },
                                    { name: 'gallon', displayName: 'Gallon' },
                                    { name: 'l', displayName: 'Liter' },
                                    { name: 'pint', displayName: 'Pint' },
                                    { name: 'quart', displayName: 'Quart' },
                                ],
                            },
                            {
                                name: 'uom_weight',
                                displayName: 'Weight',
                                children: [
                                    { name: 'g', displayName: 'Gram' },
                                    { name: 'kg', displayName: 'Kilo' },
                                    { name: 'oz', displayName: 'Ounce' },
                                    { name: 'lb', displayName: 'Pound' },
                                    { name: 'T', displayName: 'Ton' },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],

        NOUN_TO_NOUN_GROUP_CLASSIFICATION: [
            {
                name: 'address',
                group: 1,
            },
            {
                name: 'institution',
                group: 1,
            },
            {
                name: 'material_thing',
                group: 1,
            },
            {
                name: 'person',
                group: 1,
            },
            {
                name: 'place',
                group: 1,
            },
            {
                name: 'event',
                group: 2,
            },
            {
                name: 'thing',
                group: 2,
            },
            {
                name: 'identifier',
                group: 2,
            },
            {
                name: 'name',
                group: 2,
            },
            {
                name: 'property',
                group: 2,
            },
            {
                name: 'currency',
                group: 2,
            },
            {
                name: 'uom',
                group: 2,
            },
            {
                name: 'uom_age',
                group: 2,
            },
            {
                name: 'uom_area',
                group: 2,
            },
            {
                name: 'uom_length',
                group: 2,
            },
            {
                name: 'uom_duration',
                group: 2,
            },
            {
                name: 'uom_volume',
                group: 2,
            },
            {
                name: 'uom_weight',
                group: 2,
            },
            {
                name: 'number',
                group: 3,
            },
            {
                name: 'quantified_property',
                group: 3,
            },
            {
                name: 'age',
                group: 3,
            },
            {
                name: 'area',
                group: 3,
            },
            {
                name: 'depth',
                group: 3,
            },
            {
                name: 'height',
                group: 3,
            },
            {
                name: 'length',
                group: 3,
            },
            {
                name: 'price',
                group: 3,
            },
            {
                name: 'size',
                group: 3,
            },
            {
                name: 'value',
                group: 3,
            },
            {
                name: 'volume',
                group: 3,
            },
            {
                name: 'weight',
                group: 3,
            },
            {
                name: 'width',
                group: 3,
            },

            {
                name: 'date',
                group: 4,
            },
            {
                name: 'time',
                group: 4,
            },
            {
                name: 'period',
                group: 4,
            },
            {
                name: 'timestamp',
                group: 4,
            },

            {
                name: 'duration',
                group: 5,
            },

            // {
            //     name: 'number',
            //     group: 6
            // },
            {
                name: 'quantity',
                group: 6,
            },
        ],

        NOUN_TO_ADJECTIVE_GROUP_CLASSIFICATION: [
            {
                name: 'address',
                group: 1,
            },
            {
                name: 'institution',
                group: 1,
            },
            {
                name: 'material_thing',
                group: 1,
            },
            {
                name: 'person',
                group: 1,
            },
            {
                name: 'place',
                group: 1,
            },
            {
                name: 'event',
                group: 2,
            },
            {
                name: 'thing',
                group: 2,
            },
            {
                name: 'identifier',
                group: 2,
            },
            {
                name: 'name',
                group: 2,
            },
            {
                name: 'number',
                group: 2,
            },
            {
                name: 'quantity',
                group: 2,
            },
            {
                name: 'property',
                group: 2,
            },
            {
                name: 'quantified_property',
                group: 2,
            },
            {
                name: 'age',
                group: 2,
            },
            {
                name: 'area',
                group: 2,
            },
            {
                name: 'depth',
                group: 2,
            },
            {
                name: 'height',
                group: 2,
            },
            {
                name: 'length',
                group: 2,
            },
            {
                name: 'price',
                group: 2,
            },
            {
                name: 'size',
                group: 2,
            },
            {
                name: 'value',
                group: 2,
            },
            {
                name: 'volume',
                group: 2,
            },
            {
                name: 'weight',
                group: 2,
            },
            {
                name: 'width',
                group: 2,
            },
            {
                name: 'currency',
                group: 2,
            },
            {
                name: 'uom',
                group: 2,
            },
            {
                name: 'uom_age',
                group: 2,
            },
            {
                name: 'uom_area',
                group: 2,
            },
            {
                name: 'uom_length',
                group: 2,
            },
            {
                name: 'uom_duration',
                group: 2,
            },
            {
                name: 'uom_volume',
                group: 2,
            },
            {
                name: 'uom_weight',
                group: 2,
            },
            {
                name: 'date',
                group: 3,
            },
            {
                name: 'time',
                group: 3,
            },
            {
                name: 'period',
                group: 3,
            },
            {
                name: 'timestamp',
                group: 3,
            },
            {
                name: 'duration',
                group: 4,
            },
        ],

        NOUN_TO_VERB_GROUP_CLASSIFICATION: [
            {
                name: 'address',
                group: 1,
            },
            {
                name: 'institution',
                group: 1,
            },
            {
                name: 'material_thing',
                group: 1,
            },
            {
                name: 'person',
                group: 1,
            },
            {
                name: 'place',
                group: 1,
            },

            {
                name: 'event',
                group: 2,
            },
            {
                name: 'thing',
                group: 2,
            },
            {
                name: 'identifier',
                group: 2,
            },
            {
                name: 'name',
                group: 2,
            },
            {
                name: 'number',
                group: 2,
            },
            {
                name: 'quantity',
                group: 2,
            },
            {
                name: 'property',
                group: 2,
            },
            {
                name: 'quantified_property',
                group: 2,
            },
            {
                name: 'age',
                group: 2,
            },
            {
                name: 'area',
                group: 2,
            },
            {
                name: 'depth',
                group: 2,
            },
            {
                name: 'height',
                group: 2,
            },
            {
                name: 'length',
                group: 2,
            },
            {
                name: 'price',
                group: 2,
            },
            {
                name: 'size',
                group: 2,
            },
            {
                name: 'value',
                group: 2,
            },
            {
                name: 'volume',
                group: 2,
            },
            {
                name: 'weight',
                group: 2,
            },
            {
                name: 'width',
                group: 2,
            },
            {
                name: 'currency',
                group: 2,
            },
            {
                name: 'uom',
                group: 2,
            },
            {
                name: 'uom_age',
                group: 2,
            },
            {
                name: 'uom_area',
                group: 2,
            },
            {
                name: 'uom_length',
                group: 2,
            },
            {
                name: 'uom_duration',
                group: 2,
            },
            {
                name: 'uom_volume',
                group: 2,
            },
            {
                name: 'uom_weight',
                group: 2,
            },
            {
                name: 'date',
                group: 3,
            },
            {
                name: 'time',
                group: 3,
            },
            {
                name: 'period',
                group: 3,
            },
            {
                name: 'timestamp',
                group: 3,
            },
            {
                name: 'duration',
                group: 4,
            },
        ],

        NOUN_TO_ADJECTIVE_RELATIONSHIPS_BLOCK_ONE_GROUP: [
            [
                {
                    text: 'Where is someone/something %s? %s',
                    a05: 'lp(_00D0,$%s$,$%s$)',
                },
                {
                    text: 'From where is someone/something %s? %s',
                    a05: 'ls(_00D0,$%s$,$%s$)',
                },
                {
                    text: 'To where is someone/something %s? %s',
                    a05: 'lg(_00D0,$%s$,$%s$)',
                },
                {
                    text: 'Via which intermediate stages is someone/something  %s? %s',
                    a05: 'lv(_00D0,$%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'When is the someone/something %s? %s',
                    a05: 'tp(_1508,$%s$,$%s$)',
                },
                {
                    text: 'Since when is the someone/something %s? %s',
                    a05: 'ts(_1508,$%s$,$%s$)',
                },
                {
                    text: 'Till when is someone/something %s? %s',
                    a05: 'tg(_1508,$%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'How long is someone/something %s? %s',
                    a05: 'td(_1C68,$%s$,$%s$)',
                },
            ],
        ],

        NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_ONE_GROUP: [
            [
                {
                    text: 'What does the %s have? %s',
                    a05: 'possesses($%s$,$%s$)',
                },
                {
                    text: 'Where is the %s? %s',
                    a05: 'lp(_00D0,$%s$,$%s$)',
                },
                {
                    text: 'From where does the %s come? %s',
                    a05: 'ls(_00D0,$%s$,$%s$)',
                },
                {
                    text: 'To where does the %s go? %s',
                    a05: 'lg(_00D0,$%s$,$%s$)',
                },
                {
                    text: 'Via which intermediate stages does the %s lead? %s',
                    a05: 'lv(_00D0,$%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'What does the %s have? %s',
                    a05: 'possesses($%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'What is the %s measured by? %s',
                    a05: 'measured_by($%s$,$%s$)',
                },
                {
                    text: 'What does the %s have? %s',
                    a05: 'possesses($%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'What does the %s have? %s',
                    a05: 'possesses($%s$,$%s$)',
                },
                {
                    text: 'When is the %s? %s',
                    a05: 'tp(_1C68,$%s$,$%s$)',
                },
                {
                    text: 'Since when is the %s? %s',
                    a05: 'ts(_1C68,$%s$,$%s$)',
                },
                {
                    text: 'Till when is the %s? %s',
                    a05: 'tg(_1C68,$%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'What is the %s measured by? %s',
                    a05: 'measured_by($%s$,$%s$)',
                },
                {
                    text: 'What does the %s have? %s',
                    a05: 'possesses($%s$,$%s$)',
                },
                {
                    text: 'How long is the %s? %s',
                    a05: 'td(_1C68,$%s$,$%s$)',
                },
            ],
            [
                {
                    text: 'How many %s are there? %s',
                    a05: 'counted_by($%s$,$%s$)',
                },
                {
                    text: 'What does the %s have? %s',
                    a05: 'possesses($%s$,$%s$)',
                },
            ],
        ],

        NOUN_TO_NOUN_RELATIONSHIPS_BLOCK_TWO_GROUPS: [
            {
                name: 'a',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any) => {
                            return [preposition1];
                        },
                        sorter: (term1: any, term2: any, preposition1: any) => {
                            return [term1, preposition1, term2];
                        },
                    },
                ],
            },
            {
                name: 'a + b',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any) => {
                            return [preposition1];
                        },
                        sorter: (term1: any, term2: any, preposition1: any) => {
                            return [term1, preposition1, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                            return [preposition2];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                            return [term1, preposition2, term2];
                        },
                    },
                ],
            },
            {
                name: 'a / b',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                            return [preposition1, preposition2];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                            return [term1, preposition1, preposition2, term2];
                        },
                    },
                ],
            },
            {
                name: 'a / b + c',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition1, preposition2];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [term1, preposition1, preposition2, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition3];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [term1, preposition3, term2];
                        },
                    },
                ],
            },
            {
                name: 'a / c + b',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition1, preposition3];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [term1, preposition1, preposition3, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition2];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [term1, preposition2, term2];
                        },
                    },
                ],
            },
            {
                name: 'c / b + a', // same as  'b / c + a'
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition2, preposition3];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [term1, preposition2, preposition3, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition1];
                        },
                        sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [term1, preposition1, term2];
                        },
                    },
                ],
            },
            {
                name: 'a / b + c / d',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                            return [preposition1, preposition2];
                        },
                        sorter: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [term1, preposition1, preposition2, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [preposition3, preposition4];
                        },
                        sorter: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [term1, preposition3, preposition4, term2];
                        },
                    },
                ],
            },
            {
                name: 'a / c + b / d',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [preposition1, preposition3];
                        },
                        sorter: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [term1, preposition1, preposition3, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [preposition2, preposition4];
                        },
                        sorter: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [term1, preposition2, preposition4, term2];
                        },
                    },
                ],
            },
            {
                name: 'a / d + b / c',
                connections: [
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [preposition1, preposition4];
                        },
                        sorter: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [term1, preposition1, preposition4, term2];
                        },
                    },
                    {
                        a05: 'attribute(%s,$%s$,$%s$)',
                        text: 'What is someone/something the %s %s/%s? %s',
                        prepositions: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [preposition2, preposition3];
                        },
                        sorter: (
                            term1: any,
                            term2: any,
                            preposition1: any,
                            preposition2: any,
                            preposition3: any,
                            preposition4: any,
                        ) => {
                            return [term1, preposition2, preposition3, term2];
                        },
                    },
                ],
            },
        ],

        //Who works?
        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V1: [
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lp(_0394,$%s$,$%s$)',
                        text: 'Where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ls(_0394,$%s$,$%s$)',
                        text: 'From where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lg(_0394,$%s$,$%s$)',
                        text: 'To where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lv(_0394,$%s$,$%s$)',
                        text: 'Via which intermediate stages does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tp(_0394,$%s$,$%s$)',
                        text: 'When does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ts(_0394,$%s$,$%s$)',
                        text: 'Since when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tg(_0394,$%s$,$%s$)',
                        text: 'Till when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'td(_0394,$%s$,$%s$)',
                        text: 'How long does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
        ],

        //Who works what?
        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V2: [
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lp(_0394,$%s$,$%s$)',
                        text: 'Where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ls(_0394,$%s$,$%s$)',
                        text: 'From where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lg(_0394,$%s$,$%s$)',
                        text: 'To where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lv(_0394,$%s$,$%s$)',
                        text: 'Via which intermediate stages does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tp(_0394,$%s$,$%s$)',
                        text: 'When does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ts(_0394,$%s$,$%s$)',
                        text: 'Since when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tg(_0394,$%s$,$%s$)',
                        text: 'Till when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'td(_0394,$%s$,$%s$)',
                        text: 'How long does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
        ],

        //Who works what to whom / Who works whom what?
        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V3: [
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'dat($%s$,$%s$)',
                        text: 'To whom is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lp(_0394,$%s$,$%s$)',
                        text: 'Where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ls(_0394,$%s$,$%s$)',
                        text: 'From where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lg(_0394,$%s$,$%s$)',
                        text: 'To where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lv(_0394,$%s$,$%s$)',
                        text: 'Via which intermediate stages does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'dat($%s$,$%s$)',
                        text: 'To whom is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'dat($%s$,$%s$)',
                        text: 'To whom is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tp(_0394,$%s$,$%s$)',
                        text: 'When does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ts(_0394,$%s$,$%s$)',
                        text: 'Since when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tg(_0394,$%s$,$%s$)',
                        text: 'Till when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'dat($%s$,$%s$)',
                        text: 'To whom is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'td(_0394,$%s$,$%s$)',
                        text: 'How long does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
        ],

        //Who works whom whom / Who works what what?
        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_ONE_GROUPS_V4: [
            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'comp($%s$,$%s$)',
                        text: 'What is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lp(_0394,$%s$,$%s$)',
                        text: 'Where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ls(_0394,$%s$,$%s$)',
                        text: 'From where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lg(_0394,$%s$,$%s$)',
                        text: 'To where does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'lv(_0394,$%s$,$%s$)',
                        text: 'Via which intermediate stages does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'comp($%s$,$%s$)',
                        text: 'What is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'comp($%s$,$%s$)',
                        text: 'What is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tp(_0394,$%s$,$%s$)',
                        text: 'When does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'ts(_0394,$%s$,$%s$)',
                        text: 'Since when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'tg(_0394,$%s$,$%s$)',
                        text: 'Till when does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },

            {
                connections: [
                    {
                        a05: 'nom($%s$,$%s$)',
                        text: 'Who %s? %s',
                        verbForm: 'nowdoes',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'acc($%s$,$%s$)',
                        text: 'What is %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'comp($%s$,$%s$)',
                        text: 'What is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'cause($%s$,$%s$)',
                        text: 'Why does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'td(_0394,$%s$,$%s$)',
                        text: 'How long does someone/something %s? %s',
                        verbForm: 'todo',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                    {
                        a05: 'modal($%s$,$%s$)',
                        text: 'How is someone/something %s? %s',
                        verbForm: 'hasdone',
                        sorter: (term1: any, term2: any) => {
                            return [term1, term2];
                        },
                    },
                ],
            },
        ],

        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VA: {
            a: [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does somebody/something %s %s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any) => {
                        return [preposition1];
                    },
                    sorter: (term1: any, term2: any, preposition1: any) => {
                        return [term1, preposition1, term2];
                    },
                },
            ],
            'a + b': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any) => {
                        return [preposition1];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [term1, preposition1, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [preposition2];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [term1, preposition2, term2];
                    },
                },
            ],
            'a / b': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [preposition1, preposition2];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [term1, preposition1, preposition2, term2];
                    },
                },
            ],
            'a / b + c': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [preposition1, preposition2];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [term1, preposition1, preposition2, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s? %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [preposition3];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [term1, preposition3, term2];
                    },
                },
            ],
            'a / c + b': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [preposition1, preposition3];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [term1, preposition1, preposition3, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s? %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [preposition2];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [term1, preposition2, term2];
                    },
                },
            ],
            'c / b + a': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [preposition2, preposition3];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [term1, preposition2, preposition3, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s? %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any) => {
                        return [preposition1];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any, preposition3: any) => {
                        return [term1, preposition1, term2];
                    },
                },
            ],
            'a / b + c / d': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [preposition1, preposition2];
                    },
                    sorter: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [term1, preposition1, preposition2, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [preposition3, preposition4];
                    },
                    sorter: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [term1, preposition3, preposition4, term2];
                    },
                },
            ],
            'a / c + b / d': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [preposition1, preposition3];
                    },
                    sorter: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [term1, preposition1, preposition3, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [preposition2, preposition4];
                    },
                    sorter: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [term1, preposition2, preposition4, term2];
                    },
                },
            ],
            'a / d + b / c': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s? %s',
                    verbForm: 'todo',
                    prepositions: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [preposition1, preposition4];
                    },
                    sorter: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [term1, preposition1, preposition4, term2];
                    },
                },
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s? %s',
                    verbForm: 'todo',
                    prepositions: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [preposition2, preposition3];
                    },
                    sorter: (
                        term1: any,
                        term2: any,
                        preposition1: any,
                        preposition2: any,
                        preposition3: any,
                        preposition4: any,
                    ) => {
                        return [term1, preposition2, preposition3, term2];
                    },
                },
            ],
        },
        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VB: {
            a: [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any) => {
                        return [preposition1];
                    },
                    sorter: (term1: any, term2: any, preposition1: any) => {
                        return [term1, preposition1, term2];
                    },
                },
            ],
            'a / b': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [preposition1, preposition2];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [term1, preposition1, preposition2, term2];
                    },
                },
            ],
        },
        NOUN_TO_VERB_RELATIONSHIPS_BLOCK_TWO_GROUPS_VC: {
            a: [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any) => {
                        return [preposition1];
                    },
                    sorter: (term1: any, term2: any, preposition1: any) => {
                        return [term1, preposition1, term2];
                    },
                },
            ],
            'a / b': [
                {
                    a05: 'attribute(%s,$%s$,$%s$)',
                    text: 'What does someone/something %s %s/%s?  %s',
                    verbForm: 'todo',
                    prepositions: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [preposition1, preposition2];
                    },
                    sorter: (term1: any, term2: any, preposition1: any, preposition2: any) => {
                        return [term1, preposition1, preposition2, term2];
                    },
                },
            ],
        },

        RELATIONSHIPS_DEPEND_ON_CLASSIFICATION: [
            {
                a05: 'associate($%s$,$%s$)',
                text: 'What is output with %s? %s',
            },
            {
                a05: 'refer($%s$,$%s$)',
                text: 'What does %s refer to? %s',
                getSorter: (swap: any) => {
                    return (entityName1: any, entityName2: any) => {
                        return swap ? [entityName2, entityName1] : [entityName1, entityName2];
                    };
                },
            },
            {
                a05: 'refer($%s$,$%s$)',
                text: 'What does %s refer to? %s',
                sorter: (term1: any, term2: any) => {
                    return [term2, term1];
                },
            },
            {
                identifier: {
                    a05: 'identify($%s$,$%s$)',
                    text: 'What is uniquely identifying %s? %s',
                    getSorter: (swap: any) => {
                        return (entityName1: any, entityName2: any) => {
                            return swap ? [entityName1, entityName2] : [entityName2, entityName1];
                        };
                    },
                },
                name: {
                    a05: 'name($%s$,$%s$)',
                    text: 'What is the name of %s? %s',
                    getSorter: (swap: any) => {
                        return (entityName1: any, entityName2: any) => {
                            return swap ? [entityName1, entityName2] : [entityName2, entityName1];
                        };
                    },
                    swap: true,
                },
            },
        ],
    },
};

/*
 *   Lookup table for CLASSES, to be able to find default class by its name instantly
 */

LANGUAGE.EN.NAME_TO_CLASS_LOOKUP = {
    uom_weight: LANGUAGE.EN.CLASSES[0].children[11].children[6],
    uom_volume: LANGUAGE.EN.CLASSES[0].children[11].children[5],
    uom_length: LANGUAGE.EN.CLASSES[0].children[11].children[4],
    uom_duration: LANGUAGE.EN.CLASSES[0].children[11].children[3],
    uom_area: LANGUAGE.EN.CLASSES[0].children[11].children[2],
    uom_age: LANGUAGE.EN.CLASSES[0].children[11].children[1],
    currency: LANGUAGE.EN.CLASSES[0].children[11].children[0],

    uom: LANGUAGE.EN.CLASSES[0].children[11],
    timestamp: LANGUAGE.EN.CLASSES[0].children[10].children[2],
    period: LANGUAGE.EN.CLASSES[0].children[10].children[1],

    date: LANGUAGE.EN.CLASSES[0].children[10].children[0],
    time: LANGUAGE.EN.CLASSES[0].children[10],

    width: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[11],
    weight: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[10],
    volume: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[19],
    value: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[8],
    size: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[7],
    price: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[6],
    length: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[5],
    height: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[4],
    duration: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[3],
    depth: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[2],
    area: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[1],
    age: LANGUAGE.EN.CLASSES[0].children[9].children[0].children[0],

    quantified_property: LANGUAGE.EN.CLASSES[0].children[9].children[0],
    property: LANGUAGE.EN.CLASSES[0].children[9],
    place: LANGUAGE.EN.CLASSES[0].children[8],
    person: LANGUAGE.EN.CLASSES[0].children[7],
    quantity: LANGUAGE.EN.CLASSES[0].children[6].children[0],

    number: LANGUAGE.EN.CLASSES[0].children[6],
    name: LANGUAGE.EN.CLASSES[0].children[5],
    material_thing: LANGUAGE.EN.CLASSES[0].children[4],
    institution: LANGUAGE.EN.CLASSES[0].children[3],

    identifier: LANGUAGE.EN.CLASSES[0].children[2],

    event: LANGUAGE.EN.CLASSES[0].children[1],
    address: LANGUAGE.EN.CLASSES[0].children[0],
    thing: LANGUAGE.EN.CLASSES[0],
};

LANGUAGE.EN.VOWELS = ['a', 'e', 'i', 'o', 'u', 'y'];
