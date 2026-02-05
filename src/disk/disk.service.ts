import { Injectable } from '@nestjs/common';
import { PowersupplyService } from 'src/powersupply/powersupply.service';

@Injectable()
export class DiskService {

    constructor(private servicePowerSupply: PowersupplyService){}

    getData():string {
        this.servicePowerSupply.supplyPower(50)
        return 'Data from disk'
    }

}
