import { Injectable } from '@nestjs/common';
import { PowersupplyService } from 'src/powersupply/powersupply.service';

@Injectable()
export class CpuService {

    constructor(private servicePowerSupply: PowersupplyService){}

    computer(a:number, b:number):number{
        this.servicePowerSupply.supplyPower(100)
        return a + b
    }
}
