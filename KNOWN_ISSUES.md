# Known issues

These problems come from the old AngularJS app. They were kept on purpose, so that moving to the new version did not change any behaviour, except for those
under "Fixed".
Fixing one is a decision about how the app should work. Update `tests/reference/expected.json` where a fix changes the result.

## Seen in the old app

Most important first.

1. **One mistake in a file stops the rest from loading.** This is why three of the four samples in `docs/` do not open completely.
   `TPASEMC` has the data type `VARHCAR`. `SIMPLE` writes the scale factor of a unit of measure as `$100$` instead of `100`.
   `NMUSIC02` connects a column `CONTACSID`, which does not exist: its tables open, but its language entities do not.
2. **The first click on a defined term is undone** after two terms have been added. The second click works.
3. **Deleting a classification with disjoints or a unit of measure takes two presses.** The first, after confirming, removes only the disjoints or
   the unit.
4. **"Is subclass of" is also shown for instances.**
5. **Cancel does not undo column changes.** Columns added or removed in Add columns stay changed after Cancel. The diagram only shows it later.
6. **Closing the entity dialog with Escape keeps the changes**, but the diagram still shows the old name until the entity is saved again.
7. **Add columns does nothing when there are no tables.**
8. **Pressing Add twice for a new term clears its grammar fields.**

## Found in the code

These follow from the code, which was ported as it was, but were not tried in the old app.

- Changes to tables in Add tables may also remain after Cancel.
- The class `volume` is looked up at the wrong place in the class list (`NAME_TO_CLASS_LOOKUP` in `src/core/data/language.ts`).
- The error "TO : Column … is not found" can name the wrong column and table.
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
- **Data types in files no longer need to be exactly eight characters.** `$INTEGER# Known issues

These problems come from the old AngularJS app. They were kept on purpose, so that moving to the new version did not change any behaviour, except for those
under "Fixed".
Fixing one is a decision about how the app should work. Update `tests/reference/expected.json` where a fix changes the result.

## Seen in the old app

Most important first.

1. **One mistake in a file stops the rest from loading.** This is why three of the four samples in `docs/` do not open completely.
   `TPASEMC` has the data type `VARHCAR`. `SIMPLE` writes the scale factor of a unit of measure as `$100$` instead of `100`.
   `NMUSIC02` connects a column `CONTACSID`, which does not exist: its tables open, but its language entities do not.
2. **The first click on a defined term is undone** after two terms have been added. The second click works.
3. **Deleting a classification with disjoints or a unit of measure takes two presses.** The first, after confirming, removes only the disjoints or
   the unit.
4. **"Is subclass of" is also shown for instances.**
5. **Cancel does not undo column changes.** Columns added or removed in Add columns stay changed after Cancel. The diagram only shows it later.
6. **Closing the entity dialog with Escape keeps the changes**, but the diagram still shows the old name until the entity is saved again.
7. **Add columns does nothing when there are no tables.**
8. **Pressing Add twice for a new term clears its grammar fields.**

## Found in the code

These follow from the code, which was ported as it was, but were not tried in the old app.

- Changes to tables in Add tables may also remain after Cancel.
- The class `volume` is looked up at the wrong place in the class list (`NAME_TO_CLASS_LOOKUP` in `src/core/data/language.ts`).
- The error "TO : Column … is not found" can name the wrong column and table.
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
  , `$TIMESTAMP# Known issues

These problems come from the old AngularJS app. They were kept on purpose, so that moving to the new version did not change any behaviour, except for those
under "Fixed".
Fixing one is a decision about how the app should work. Update `tests/reference/expected.json` where a fix changes the result.

## Seen in the old app

Most important first.

1. **One mistake in a file stops the rest from loading.** This is why three of the four samples in `docs/` do not open completely.
   `TPASEMC` has the data type `VARHCAR`. `SIMPLE` writes the scale factor of a unit of measure as `$100$` instead of `100`.
   `NMUSIC02` connects a column `CONTACSID`, which does not exist: its tables open, but its language entities do not.
2. **The first click on a defined term is undone** after two terms have been added. The second click works.
3. **Deleting a classification with disjoints or a unit of measure takes two presses.** The first, after confirming, removes only the disjoints or
   the unit.
4. **"Is subclass of" is also shown for instances.**
5. **Cancel does not undo column changes.** Columns added or removed in Add columns stay changed after Cancel. The diagram only shows it later.
6. **Closing the entity dialog with Escape keeps the changes**, but the diagram still shows the old name until the entity is saved again.
7. **Add columns does nothing when there are no tables.**
8. **Pressing Add twice for a new term clears its grammar fields.**

## Found in the code

These follow from the code, which was ported as it was, but were not tried in the old app.

- Changes to tables in Add tables may also remain after Cancel.
- The class `volume` is looked up at the wrong place in the class list (`NAME_TO_CLASS_LOOKUP` in `src/core/data/language.ts`).
- The error "TO : Column … is not found" can name the wrong column and table.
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
  and small letters are accepted as well.
  Files are still saved with eight characters. An unknown type is named in the message, with its line.
- **If saving fails for another reason, a message is shown** and Save as stays open.
- **"for something with something" is no longer read as "for / with something"** when a file is opened.

## What is different from the old app

- The layout is the same, with updated Bootstrap styling.
- The Help buttons, which did nothing, are gone.
- Key columns show their key icon, and the relationship dialog shows its warning. Both were invisible because of missing files or texts.
- In a relationship dialog, a table that cannot be changed is shown as text instead of a disabled menu.
- Not carried over because nothing could open them: the hide-columns dialog and an older copy of the New project dialog.
