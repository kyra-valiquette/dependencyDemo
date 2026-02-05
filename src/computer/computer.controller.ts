import { Controller, Get } from '@nestjs/common';
import { DiskService } from 'src/disk/disk.service';
import { CpuService } from 'src/cpu/cpu.service';
import { PowersupplyService } from 'src/powersupply/powersupply.service';

@Controller('computer')
export class ComputerController {

    constructor(
        private serviceCpu: CpuService,
        private serviceDisk: DiskService,
        private servicePower: PowersupplyService){}
            @Get()
            run(){
                return [
                    'supply au début : ' + this.servicePower.getSupply(),
                    'cpu info 5 + 10 : ' + this.serviceCpu.computer(5, 10),
                    'disk info : '+this.serviceDisk.getData(),
                    'supply à la fin : '+this.servicePower.getSupply(),
                ]
            }    
}
