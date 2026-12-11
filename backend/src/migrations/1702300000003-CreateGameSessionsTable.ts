import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class CreateGameSessionsTable1702300000003 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'game_sessions',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()'
          },
          {
            name: 'game_type',
            type: 'varchar',
            isNullable: false
          },
          {
            name: 'player_ids',
            type: 'jsonb',
            isNullable: false,
            default: "'[]'"
          },
          {
            name: 'status',
            type: 'varchar',
            default: "'active'",
            isNullable: false
          },
          {
            name: 'scores',
            type: 'jsonb',
            isNullable: true
          },
          {
            name: 'join_code',
            type: 'varchar',
            isNullable: true,
            isUnique: true
          },
          {
            name: 'created_by_id',
            type: 'uuid',
            isNullable: false
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP'
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP'
          }
        ]
      }),
      true
    );

    await queryRunner.createForeignKey(
      'game_sessions',
      new TableForeignKey({
        columnNames: ['created_by_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE'
      })
    );

    await queryRunner.createIndex(
      'game_sessions',
      new TableIndex({
        columnNames: ['status']
      })
    );

    await queryRunner.createIndex(
      'game_sessions',
      new TableIndex({
        columnNames: ['created_at']
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('game_sessions');
    if (table) {
      const foreignKey = table.foreignKeys.find(fk => fk.columnNames.includes('created_by_id'));
      if (foreignKey) await queryRunner.dropForeignKey('game_sessions', foreignKey);
    }
    await queryRunner.dropTable('game_sessions');
  }
}
