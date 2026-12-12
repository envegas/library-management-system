
import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Patch,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { Request } from 'express';

import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';


interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    email: string;
    role: string;
  };
}

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  @Post()
  create(
    @Body() dto: CreateBorrowRequestDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.borrowRequestsService.create(
      req.user.userId,
      dto,
    );
  }

   // New endpoint: Approve or reject borrow request
  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestStatusDto,
  ) {
    return this.borrowRequestsService.updateStatus(id, dto);
  }

}
