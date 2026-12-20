# DataUrl Placeholder Resolution

This document describes how `DataUrl` placeholders are resolved by the Angular and Vue form generators.

Applies to:
- `@open-dcp/form`'s shared `resolveFormGeneratorDataUrl` helper,
- `projects/open-dcp/angular-form/src/lib/form-generator/helpers/DataLoader.class.ts`,
- `vue-form/src/components/form-generator/FormGeneratorNode.vue`.

## Supported Placeholder Standards

All placeholders use `${...}` and can be mixed in a single `DataUrl`.

### 1) Flat key (backward compatible)

```text
${complaint_health_e2e|178}
```

- Current standard used by existing projects.
- Resolver behavior:
  1. looks in current parent group,
  2. then in root form object,
  3. then deep-searches nested objects by key.
- Dotted field paths are also accepted, with lookup starting from the closest matching ancestor and then the root.

### 2) Relative key (`./`)

```text
${./commercial_deviations_health_e2e|189}
```

- Resolves a field relative to the current field's parent group.
- For a field inside a repeatable array, the current row index is part of the path.

### 3) Relative traversal (`../`)

```text
${../commercial_deviations_group_e2e|187.commercial_deviations_health_e2e|189}
${../../../global_target|99}
```

- `../` goes one group level up from the current field's parent context.
- You can chain it (`../../`, `../../../`, ...).

### 4) Root path (`$root.`)

```text
${$root.complaints_group_e2e|170.complaint_health_e2e|178}
```

- Path starts from the root form object.
- Use this when the field can be outside the current group.

## Minimal Mixed Example

```text
/tph/assessment/form/result/aggregated?flat=${complaint_health_e2e|178}&relativeLocal=${./local_health|1}&relativeParentSibling=${../commercial_deviations_group_e2e|187.commercial_deviations_health_e2e|189}&root=${$root.assessment_root|1.complaints_group_e2e|170.complaint_health_e2e|178}
```

## Resolution Notes

- Placeholder keys are trimmed before resolution.
- Missing/null/undefined values substitute as empty strings, but loading is deferred until all placeholders have non-empty values.
- Option loading waits until every placeholder has a non-empty value; `$DCP-*` values also defer loading.
- Both generators reload options when a resolved URL dependency changes, including dependencies absent from `ConditionGroups`.
- Angular preserves its existing raw string/JSON substitution; Vue preserves its existing URI-encoding behavior.
- For new configurations, prefer `$root.` paths when names may repeat across groups.

## Tests

Behavior is covered by:
- `projects/open-dcp/angular-form/src/lib/form-generator/helpers/DataUrlPlaceholders.spec.ts`
- `../../form/src/__tests__/FormGeneratorDataUrl.test.ts`
