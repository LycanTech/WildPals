# Restore runbook — Wild Pals

Last verified: 2026-12-06 (Day 26). Backup = Velero (manifests) + pg_dump (data).
Promotion to signed prod image verified 2026-12-06 19:19 EST.

## What backs up what
- Velero schedule `wildpals-daily` (02:00 UTC, keeps backups 7 days) backs up prod's
  manifests into the `backups` container in storage account `kenjiwildpals`.
- Velero does NOT back up database data (volume snapshots are off). The data
  comes from a manual pg_dump — take one before any risky change:
  `kubectl -n wildpals-prod exec -i wildpals-db-postgresql-0 -- env PGPASSWORD=changeme pg_dump -U wildpals -d wildpals > wildpals-backup-YYYYMMDD.sql`

## If prod dies
1. `velero backup get` — pick the latest Completed backup.
2. Restore the manifests into a fresh namespace:
   `velero restore create --from-backup <name> --namespace-mappings wildpals-prod:<target> --exclude-resources ingresses.networking.k8s.io`
3. Restore the data from the latest pg_dump:
   `kubectl -n <target> exec -i wildpals-db-postgresql-0 -- env PGPASSWORD=changeme psql -U wildpals -d wildpals < wildpals-backup-<date>.sql`
4. Verify: `SELECT count(*) FROM "Animal";` must return 6, and the API must
   answer `/v1/animals` with all 6 animals.
5. Re-point ingress/DNS at the restored namespace (or restore into
   `wildpals-prod` after deleting the broken one).

## Known gotchas (found Dec 6, 2026)
- Velero Azure plugin v1.15 with access-key auth REQUIRES
  `storageAccountKeyEnvVar=AZURE_STORAGE_ACCOUNT_ACCESS_KEY` in the
  BackupStorageLocation config, or the plugin tries managed identity and the
  location stays Unavailable. `velero backup-location set` in v1.19 takes no
  --provider/--bucket/--config — patch the BSL with kubectl instead.
- Kyverno's signed-images policy blocks restoring the API unless prod runs a
  signed image. (Dec 6: prod was on unsigned 4133c2c and a test restore was
  blocked; fixed the same day by promoting to signed 9bfbab5 via PR.)
  Standing rule: only promote images whose Cosign signature verifies
  against the release workflow — never promote an unsigned image to prod.
- `velero backup-location get` must show Available before any backup.
- Prisma sign/migrate must run from apps/api (the config lives there).
