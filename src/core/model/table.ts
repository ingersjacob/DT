/**
     *  Class that represents a table in a database.
     *  @name - A name of the table. A string.
     *  @columns - a list of columns, instances of Column class.
     *
     */

export class Table {
    name: any;
    columns: any;
    creator: any;
    joins?: any[];
    inclusions?: any[];

    constructor(name: any, columns: any, creator?: any) {
        this.name = name;
        this.columns = columns;
        this.creator = creator || '';
    }
}
