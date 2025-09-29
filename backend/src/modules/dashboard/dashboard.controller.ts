import { Controller, Get } from '@nestjs/common';

@Controller('api')
export class DashboardController {
  @Get()
  findAll() {
    return {
      success: true,
      message: 'Dashboard Data Fetched',
      data: { users: 100, sales: 5000 },
    };
  }
}
