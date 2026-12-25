import type { ComponentType } from 'react';
import { DefineDependencyView, DefineEntityDependencyView } from './dependency-views';
import { EntityView } from './entity-view';
import { ConfirmView, NewProjectView, OpenFileView, SaveAsView } from './project-views';
import { AddColumnsView, AddTablesView, DefineColumnInformationView, DefineColumnView } from './table-views';

/** The view for each kind of dialog. The kind is the first argument of `openDialog`. */
export const dialogViews: Record<string, ComponentType<{ dialog: any }>> = {
    confirm: ConfirmView,
    newProject: NewProjectView,
    openFile: OpenFileView,
    saveAs: SaveAsView,
    addTables: AddTablesView,
    addColumns: AddColumnsView,
    defineColumn: DefineColumnView,
    defineColumnInformation: DefineColumnInformationView,
    defineDependency: DefineDependencyView,
    defineEntityDependency: DefineEntityDependencyView,
    entity: EntityView,
};
