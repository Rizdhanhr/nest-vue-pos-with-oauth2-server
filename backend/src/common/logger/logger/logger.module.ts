import { Module, Global } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { transports, format } from 'winston';
import * as fs from 'fs-extra';
import * as path from 'path';

const { combine, timestamp, printf } = format;

// Fungsi untuk buat folder dan file log per tanggal
const getLogPath = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  // root project
  const projectRoot = path.resolve(__dirname, '../../../..');

  // folder logs/tahun/bulan
  const dir = path.join(projectRoot, 'logs', year.toString(), month);
  fs.ensureDirSync(dir);

  // file log per hari
  return path.join(dir, `${day}.log`);
};

// format log
const logFormat = printf(({ level, message, timestamp }) => {
  if (typeof message === 'object') message = JSON.stringify(message, null, 2);
  return `${timestamp} [${level.toUpperCase()}]: ${message}`;
});

@Module({
  imports: [
    WinstonModule.forRoot({
      transports: [
        new transports.Console({
          format: combine(
            timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            logFormat,
          ),
        }),
        new transports.File({
          filename: getLogPath(),
          format: combine(
            timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            logFormat,
          ),
        }),
      ],
    }),
  ],
  exports: [WinstonModule],
})
export class LoggerModule {}
