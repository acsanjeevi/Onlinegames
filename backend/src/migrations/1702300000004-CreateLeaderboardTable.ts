import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class CreateLeaderboardTable1702300000004 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'leaderboard',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()'
          },
          {
            name: 'user_id',
            type: 'uuid',
            isNullable: false
          },
          {
            name: 'game_id',
            type: 'varchar',
            isNullable: false
          },
          {
            name: 'score',
            type: 'integer',
            default: 0,
            isNullable: false
          },
          {
            name: 'rank',
            type: 'integer',
            isNullable: true
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP'
          }
        ],
        uniques: [
          {
            columnNames: ['user_id', 'game_id']
          }
        ]
      }),
      true
    );

    await queryRunner.createForeignKey(
      'leaderboard',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE'
      })
    );

    await queryRunner.createIndex(
      'leaderboard',
      new TableIndex({
        columnNames: ['game_id', 'rank']
      })
    );

    await queryRunner.createIndex(
      'leaderboard',
      new TableIndex({
        columnNames: ['score'],
        isUnique: false
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('leaderboard');
    if (table) {
      const foreignKey = table.foreignKeys.find(fk => fk.columnNames.includes('user_id'));
      if (foreignKey) await queryRunner.dropForeignKey('leaderboard', foreignKey);
    }
    await queryRunner.dropTable('leaderboard');
  }
}
