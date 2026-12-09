# Database and migration workflow

PostgreSQL is the durable store for accounts, conversations, study data, and application records. pgvector supports semantic retrieval over uploaded documents.

## Schema changes
1. Update the relevant SQLAlchemy model.
2. Generate or write an Alembic migration.
3. Review the generated upgrade and downgrade operations.
4. Test the migration against a disposable database.
5. Include migration notes in the pull request.
6. Deploy the migration before relying on the new schema in application code.

Avoid editing an already-applied migration. Prefer additive changes when a deployment may overlap old and new application versions.

## Operational notes
Use a least-privilege database credential in production. Keep connection strings out of source control and use TLS for hosted database connections.