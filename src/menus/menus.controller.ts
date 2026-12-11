import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { QueryMenuDto } from './dto/query-menu.dto.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Post()
  create(@Body() dto: CreateMenuDto) {
    return this.service.create(dto); // 201 { id }
  }

  @Get()
  findAll(@Query() query: QueryMenuDto) {
    return this.service.findAll(query);
  }

  // ต้องอยู่ก่อน ':id' ไม่งั้นคำว่า "search" จะถูกมองเป็น id
  @Get('search')
  search(@Query('q') q?: string) {
    return this.service.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}