
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';
import { BorrowStatus } from '../generated/prisma/client';


@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    // Check whether the requested book exists
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    // Prevent duplicate active requests by the same patron
    const existingRequest = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId: dto.bookId,
        status: {
          in: [BorrowStatus.PENDING, BorrowStatus.APPROVED],
        },
      },
    });

    if (existingRequest) {
      throw new ConflictException(
        'You already have an active request for this book',
      );
    }

    // Create the borrow request
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
      },
      include: {
        book: true,
      },
    });
  }
  

async updateStatus(
  requestId: number,
  dto: UpdateBorrowRequestStatusDto,
) {
  return this.prisma.$transaction(
    async (tx) => {
      // Find the borrow request
      const borrowRequest = await tx.borrowRequest.findUnique({
        where: { id: requestId },
        include: { book: true },
      });

      if (!borrowRequest) {
        throw new NotFoundException('Borrow request not found');
      }

      // Only pending requests can be processed
      if (borrowRequest.status !== BorrowStatus.PENDING) {
        throw new ConflictException(
          'Only pending borrow requests can be approved or rejected',
        );
      }

      // Check availability when approving
      if (dto.status === BorrowStatus.APPROVED) {
        const activeLoans = await tx.borrowRequest.count({
          where: {
            bookId: borrowRequest.bookId,
            status: BorrowStatus.APPROVED,
          },
        });

        if (activeLoans >= borrowRequest.book.totalCopies) {
          throw new ConflictException(
            'No available copies of this book',
          );
        }
      }

      // Calculate a 14-day due date for approved requests
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);

      // Update the request
      return tx.borrowRequest.update({
        where: { id: requestId },
        data: {
          status: dto.status,
          dueDate:
            dto.status === BorrowStatus.APPROVED
              ? dueDate
              : null,
        },
        include: {
          book: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      });
    },
    {
      isolationLevel: 'Serializable',
    },
  );

  }
}
