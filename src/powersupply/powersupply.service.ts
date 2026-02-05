import { Injectable, Scope } from '@nestjs/common';

@Injectable({scope:Scope.TRANSIENT})
export class PowersupplyService {
    private supply = 500;


    getSupply(): number {
        return this.supply;
    }

    supplyPower(watts: number) : string{
        this.supply -= watts;
        return 'Supplying ' + watts + ' watts.';
    }
}
