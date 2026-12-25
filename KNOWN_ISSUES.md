# Known issues

These problems come from the old AngularJS app. They were kept on purpose, so that moving to the new version did not change any behaviour.
Fixing one is a decision about how the app should work. Update `tests/reference/expected.json` where a fix changes the result.

## Seen in the old app

Most important first.

1. **An opened file often cannot be saved.** If the file has an entity with a syntax phrase, saving stops. The same happens if it has a
   relationship that the app does not recognise. No file is created and no message is shown; the error is only in the browser console.
   (`src/core/parsing/a05-builder.ts`: loaded phrases lack `prepositions`, and unknown relationships are stored as `[undefined]`.)
2. **None of the sample files in `docs/` can be opened.** Data types must be written with exactly eight characters, such as `$INTEGER $`,
   as the app itself writes them. The samples have `$INTEGER$`. A message is shown.
3. **After correcting the data types, three of the four samples still fail.** `SIMPLE` has a unit of measure with a scale factor the parser does
   not accept. `NMUSIC02` and `TPASEMC` refer to the column `CONTACTSID`, which is reported as missing from the table `CONTACTS`.
4. **New project understands very little SQL.** Only `CREATE TABLE` in capitals, with lowercase `int` and `varchar(n)` columns. Anything else, such as
   `INTEGER`, `NOT NULL` or `char(3)`, does nothing when you press Ok: the dialog stays open without a message.
5. **The first click on a defined term is undone** after two terms have been added. The second click works.
6. **Deleting a classification with disjoints or a unit of measure takes two presses.** The first, after confirming, removes only the disjoints or
   the unit.
7. **"Is subclass of" is also shown for instances.**
8. **Cancel does not undo column changes.** Columns added or removed in Add columns stay changed after Cancel. The diagram only shows it later.
9. **Closing the entity dialog with Escape keeps the changes**, but the diagram still shows the old name until the entity is saved again.
10. **Add columns does nothing when there are no tables**, and double-clicking a column without a length (such as `int`) does not open Edit column.
11. **Pressing Add twice for a new term clears its grammar fields.**

## Found in the code

These follow from the code, which was ported as it was, but were not tried in the old app.

- Changes to tables in Add tables may also remain after Cancel.
- The class `volume` is looked up at the wrong place in the class list (`NAME_TO_CLASS_LOOKUP` in `src/core/data/language.ts`).
- The error "TO : Column … is not found" can name the wrong column and table.
- Editing an existing join between tables also marks it as an inclusion.

## What is different from the old app

- The layout is the same, with updated Bootstrap styling.
- The Help buttons, which did nothing, are gone.
- Key columns show their key icon, and the relationship dialog shows its warning. Both were invisible because of missing files or texts.
- In a relationship dialog, a table that cannot be changed is shown as text instead of a disabled menu.
- Not carried over because nothing could open them: the hide-columns dialog and an older copy of the New project dialog.
