With Changesets, every release starts as a `.changeset/<name>.md` file describing the
change and the bump type. `npx changeset` creates one; CI turns merged changesets into a
Version PR and publishes the package.
