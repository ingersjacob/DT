# Known issues

These problems come from the old AngularJS app. They were kept on purpose, so that moving to the new version did not change any behaviour, except for those
under "Fixed".
Fixing one is a decision about how the app should work. Update `tests/reference/expected.json` where a fix changes the result.

## Seen in the old app

Most important first.

1. **Most mistakes in a file stop it from opening.** A message says what is wrong. This is why two of the four samples in `docs/` do not open:
   `TPASEMC` has the data type `VARHCAR`, and `SIMPLE` has its `instance` statements the wrong way round.
2. **The first click on a defined term is undone** after two terms have been added. The second click works.
3. **Deleting a classification with disjoints or a unit of measure takes two presses.** The first, after confirming, removes only the disjoints or
   the unit.
4. **"Is subclass of" is also shown for instances.**
5. **Closing the entity dialog with Escape keeps the changes**, but the diagram still shows the old name until the entity is saved again.
6. **Add columns does nothing when there are no tables.**
7. **Pressing Add twice for a new term clears its grammar fields.**

## Found in the code

These follow from the code, which was ported as it was, but were not tried in the old app.

- The class `volume` is looked up at the wrong place in the class list (`NAME_TO_CLASS_LOOKUP` in `src/core/data/language.ts`).
- Editing an existing join between tables also marks it as an inclusion.
- `TIMESTMP` and `BOOLEAN` columns have no matching columns to choose when two tables are connected
  (`filterCompatibleColumnsByType` in `src/core/services/utils.ts` does not know them).
- A frame with a combination of prepositions that the app cannot show, such as `22,0,24,2`, is dropped when the file is opened and saved.

## Fixed

- **Opened files can be saved.** Files with a syntax phrase, or with a relationship that has no phrase in the app, could not be saved and no message
  was shown. Relationships from a file are now written back exactly as they were, unless they are changed in the app. Those without a phrase are not
  listed in the relationship dialog, and stay until the connection is deleted.
- **Connected entities can be dragged onto each other either way.** Dragging in the opposite direction showed nothing as selected, and Ok
  then replaced the existing relationships and saved the new ones the wrong way round.
- **New project reads ordinary `CREATE TABLE` statements**, in capitals or not, with all data types that files support, table owners, keys,
  constraints and comments. It says what is wrong, and on which line, if it cannot read something. Before, it only knew `int` and
  `varchar(n)`, lost all lengths, mixed up columns after a `PRIMARY KEY`, and **saved files that could not be opened again**.
  Constraints other than primary keys are not kept, and a message says so for foreign keys. Tables without an owner get the owner `DEFAULT`.
- **Data types in files no longer need to be exactly eight characters.** `$INTEGER$`, `$TIMESTAMP$` and small letters are accepted as well.
  Files are still saved with eight characters. An unknown type is named in the message, with its line.
- **A connection to a table or column that does not exist no longer stops the rest of a file from opening.** It is left out, and a message
  that stays until it is clicked lists what was left out. Before, only the tables opened, so saving lost all language entities.
- **A file that cannot be opened no longer affects anything else.** The project that is open stays open and unchanged. Before, it was closed
  first, some entities of the broken file could stay in the list of classes, and after a file that was cut off no other file could be opened
  until the page was reloaded.
- **Cancel and Escape undo all changes in Add tables and Add columns.** Before, added and removed columns and new table names stayed.
  Defining a column also no longer changes a column of the same name in a table with the same name but another owner.
- **The scale factor of a unit of measure may be written as `$100$`** as well as `100`.
- **If saving fails for another reason, a message is shown** and Save as stays open.
- **"for something with something" is no longer read as "for / with something"** when a file is opened.

## What is different from the old app

- The app begins with a start screen: open a file, start empty, create from SQL, or try a small example. The menus appear after that.
- The Mode and Action menus are now a view switch and buttons, and Save has its own button. Add columns is off while there are no tables.
- Tips, an explanation of each view and texts in empty diagrams say what to do. The tips stay away once they are closed.
- Pointing at a table, column, entity or line shows an edit button. It does the same as double-clicking, which also works on the name of a
  table now.
- When the window changes size, all tables stay in view, unless you moved or zoomed the view yourself.
- Tables are cards with a column on each line, with its key and data type. Connections are curves between the columns they connect.
- Entities have a colour for each type of word, with an explanation above the diagram. Long names are on two lines. Groups of entities that
  are not connected are placed closer together, and the view shows all entities after opening a file.
- The entity window shows its tabs as steps, each with a question, an explanation and an example, and with Back and Next. The list of classes
  opens by itself. A new entity can be discarded; that used to give an error.
- The colours are light, with the orange of the logo for main buttons and what is selected.
- The Help buttons, which did nothing, are gone.
- Tables no longer open on top of each other. They are placed in columns, connected tables near each other, and the view shows all of them. A new table gets a free place. Positions are not saved, because `.A05` files have no place for them.
- A table counts as dropped on another one only if they really overlap. Before, that also happened near a table.
- Fit shows the whole diagram. It used to go back to the starting position at normal size, whatever was out of view.
- Key columns show their key icon, and the relationship dialog shows its warning. Both were invisible because of missing files or texts.
- In a relationship dialog, a table that cannot be changed is shown as text instead of a disabled menu.
- Not carried over because nothing could open them: the hide-columns dialog and an older copy of the New project dialog.
