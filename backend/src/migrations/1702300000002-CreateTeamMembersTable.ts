import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class CreateTeamMembersTable1702300000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'team_members',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()'
          },
          {
            name: 'team_id',
            type: 'uuid',
            isNullable: false
          },
          {
            name: 'user_id',
            type: 'uuid',
            isNullable: false
          },
          {
            name: 'role',
            type: 'varchar',
            default: "'member'",
            isNullable: false
          },
          {
            name: 'joined_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP'
          }
        ],
        uniques: [
          {
            columnNames: ['team_id', 'user_id']
          }
        ]
      }),
      true
    );

    await queryRunner.createForeignKey(
      'team_members',
      new TableForeignKey({
        columnNames: ['team_id'],
        referencedTableName: 'teams',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE'
      })
    );

    await queryRunner.createForeignKey(
      'team_members',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE'
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('team_members');
    if (table) {
      const teamForeignKey = table.foreignKeys.find(fk => fk.columnNames.includes('team_id'));
      const userForeignKey = table.foreignKeys.find(fk => fk.columnNames.includes('user_id'));
      if (teamForeignKey) await queryRunner.dropForeignKey('team_members', teamForeignKey);
      if (userForeignKey) await queryRunner.dropForeignKey('team_members', userForeignKey);
    }
    await queryRunner.dropTable('team_members');
  }
}
