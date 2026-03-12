import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { GetUsersFilterDto } from './users/dto/get-users-filter.dto';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prismaService: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('users')
  async getUsers(@Query() filterDto: GetUsersFilterDto) {

    const { name, email, search } = filterDto;

    const where: any = {}

    // generate filter
    // filter exact match for name
    if (name) {
      where.name = name
    }

    // filter exact for email
    if (email) {
      where.email = email
    }

    if(search) {
      where.OR = [
        {name: {contains: search, mode: 'insensitive'}},
        {email: {contains: search, mode: 'insensitive'}},
      ]
    }

    return this.prismaService.user.findMany({where});
  }
}
