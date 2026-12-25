# Comparison with the old app

`expected.json` holds what the old AngularJS app produced for every input in `corpus.json`: tokens, parsed data, the models, relationship
phrases in order, exported `.a05` text and SQL conversions, including which inputs failed and with what error.
`reference.test.ts` runs the same steps on the new code, with the clock fixed, and expects identical results.

`record.js` is the recorder shared by both. The expected results came from the old app itself (git tag `legacy-angularjs`), so do not
regenerate them from the new code. If you change behaviour on purpose, such as fixing an item in `KNOWN_ISSUES.md`,
edit only the affected results.

Changed on purpose so far: `parsed`, `language`, `rel`, `saved` and `savedPatched` of `padded/NMUSIC02`, `padded/TPASEMC` and
`fixture/RELATIONSHIP_DEPEND_ON_SYNTAX`, when saving opened files was fixed.
The results for `CREATE TABLE` statements were removed when New project got its own reader (`src/core/sql/create-table-reader.ts`).
The samples under `docs/` are compared with their `padded/` versions, since the old app could not open them.
`padded/SIMPLE` gets further than in the old app, since the scale factor of a unit may be written as `$100$`.
