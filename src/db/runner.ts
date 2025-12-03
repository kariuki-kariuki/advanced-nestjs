import { Logger } from '@nestjs/common';
import AppDataSource from './datasource';

export async function runMigrations() {
  const logger = new Logger(runMigrations.name);

  try {
    logger.log('Running migrations................');
    const dataSource = await AppDataSource.initialize();
    await dataSource.runMigrations();
    logger.log('Migration Completed...............');
  } catch (err) {
    logger.error('Cannot start the app. Migrations have failed! \n', err);
    process.exit(0);
  }
}
