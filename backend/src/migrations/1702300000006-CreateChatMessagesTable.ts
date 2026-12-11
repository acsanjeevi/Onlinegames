import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class CreateChatMessagesTable1702300000006 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'chat_messages',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()'
          },
          {
            name: 'session_id',
            type: 'uuid',
            isNullable: false
          },
          {
            name: 'user_id',
            type: 'uuid',
            isNullable: false
          },
          {
            name: 'message',
            type: 'text',
            isNullable: false
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP'
          }
        ]
      }),
      true
    );

    await queryRunner.createForeignKey(
      'chat_messages',
      new TableForeignKey({
        columnNames: ['session_id'],
        referencedTableName: 'game_sessions',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE'
      })
    );

    await queryRunner.createForeignKey(
      'chat_messages',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE'
      })
    );

    await queryRunner.createIndex(
      'chat_messages',
      new TableIndex({
        columnNames: ['session_id', 'created_at']
      })
    );

    await queryRunner.createIndex(
      'chat_messages',
      new TableIndex({
        columnNames: ['user_id']
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('chat_messages');
    if (table) {
      const sessionForeignKey = table.foreignKeys.find(fk => fk.columnNames.includes('session_id'));
      const userForeignKey = table.foreignKeys.find(fk => fk.columnNames.includes('user_id'));
      if (sessionForeignKey) await queryRunner.dropForeignKey('chat_messages', sessionForeignKey);
      if (userForeignKey) await queryRunner.dropForeignKey('chat_messages', userForeignKey);
    }
    await queryRunner.dropTable('chat_messages');
  }
}
