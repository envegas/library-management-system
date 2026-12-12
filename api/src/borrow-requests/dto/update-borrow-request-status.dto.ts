
import { IsIn } from 'class-validator';

export class UpdateBorrowRequestStatusDto {
  @IsIn(['APPROVED', 'REJECTED'])
  status!: 'APPROVED' | 'REJECTED';
}
