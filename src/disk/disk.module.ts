import { Module } from '@nestjs/common';
import { DiskService } from './disk.service';
import { PowersupplyModule } from 'src/powersupply/powersupply.module';

@Module({
  imports:[PowersupplyModule],
  providers: [DiskService],
  exports: [DiskService]
})
export class DiskModule {}
