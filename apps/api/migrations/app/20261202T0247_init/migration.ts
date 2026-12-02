#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/fd2c2f868279881d0c7d329ed8dd46c513846a8b3d9c43d2a0bfc6af97c99eb5/contract';
import endContract from '../../snapshots/fd2c2f868279881d0c7d329ed8dd46c513846a8b3d9c43d2a0bfc6af97c99eb5/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Animal',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('emoji', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('habitat', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sound', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Fact',
        columns: [
          col('animalId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('text', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'QuizQuestion',
        columns: [
          col('animalId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('answer', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('options', 'text[]', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1', many: true },
          }),
          col('sound', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'QuizQuestion_options_elem_not_null_cd282aaa',
            sql`array_position("options", NULL) IS NULL`,
          ),
        ],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fact',
        index: 'Fact_animalId_idx_ffe1386b',
        columns: ['animalId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'QuizQuestion',
        index: 'QuizQuestion_animalId_idx_ffe1386b',
        columns: ['animalId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Fact',
        foreignKey: {
          name: 'Fact_animalId_fkey',
          columns: ['animalId'],
          references: { schema: 'public', table: 'Animal', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'QuizQuestion',
        foreignKey: {
          name: 'QuizQuestion_animalId_fkey',
          columns: ['animalId'],
          references: { schema: 'public', table: 'Animal', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
