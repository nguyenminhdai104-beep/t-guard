import { Controller, Get, Put, Post, Body, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UpdateProfileDto, LinkAccountDto } from './dto/user.dto';

@Controller('v1/users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  async getProfile(@CurrentUser() user: { id: string }) {
    return this.userService.getProfile(user.id);
  }

  @Put('profile')
  async updateProfile(
    @CurrentUser() user: { id: string },
    @Body() dto: UpdateProfileDto,
  ) {
    return this.userService.updateProfile(user.id, dto);
  }

  @Post('links')
  async createLink(
    @CurrentUser() user: { id: string },
    @Body() dto: LinkAccountDto,
  ) {
    return this.userService.createLink(user.id, dto);
  }

  @Get('links')
  async getLinks(@CurrentUser() user: { id: string }) {
    return this.userService.getLinks(user.id);
  }
}
