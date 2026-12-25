/**
     *  Class that represents a column in a databas table.
     *  @name - A name of thecolumn. A string.
     *  @type - type of this column. Represented by a set of constants (CONSTANTS.DB.TYPE).
     *  @length - length of the column. Is an integer.
     *  @isKey - shows if this column is a key or a part of it.
     *
     */

export class Column {
    name: any;
    type: any;
    exclude: any;
    length: any;
    caseConversion: any;
    isKey: any;
    excluded?: boolean;
    hidden?: boolean;

    constructor(name: any, type: any, length: any, caseConversion?: any) {
        this.name = name;
        this.type = type;
        this.exclude = false;
        this.length = length;
        this.caseConversion = caseConversion || 'n';
        this.isKey = false;
    }
}
