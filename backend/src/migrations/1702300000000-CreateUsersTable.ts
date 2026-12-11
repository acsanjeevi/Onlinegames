import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUsersTable1702300000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()'
          },
          {
            name: 'email',
            type: 'varchar',
            isUnique: true,
            isNullable: false
          },
          {
            name: 'username',
            type: 'varchar',
            isUnique: true,
            isNullable: false
          },
          {
            name: 'password_hash',
            type: 'varchar',
            isNullable: false
          },
          {
            name: 'profile_data',
            type: 'jsonb',
            isNullable: true,
            default: 'null'
          },
          {
            name: 'avatar_url',
            type: 'varchar',
            isNullable: true
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP'
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP'
          }
        ],
        indices: [
          {
            columnNames: ['email']
          },
          {
            columnNames: ['username']
          }
        ]
      }),
      true
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('users');
  }
}
