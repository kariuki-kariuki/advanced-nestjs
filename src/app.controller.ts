import { Controller, Get, Redirect } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Redirect('https://kariuki-portfolio.vercel.app/', 200)
  getHello(): string {
    return this.appService.getHello();
  }
}
