/*
 * SPDX-License-Identifier: Apache-2.0
 */

import { Context, Contract, Info, Returns, Transaction } from 'fabric-contract-api';
import { MyAssettwo } from './my-assettwo';

@Info({title: 'MyAssettwoContract', description: 'My Smart Contract' })
export class MyAssettwoContract extends Contract {

    @Transaction(false)
    @Returns('boolean')
    public async myAssettwoExists(ctx: Context, myAssettwoId: string): Promise<boolean> {
        const buffer = await ctx.stub.getState(myAssettwoId);
        return (!!buffer && buffer.length > 0);
    }

    @Transaction()
    public async createMyAssettwo(ctx: Context, myAssettwoId: string, value: string): Promise<void> {
        const exists = await this.myAssettwoExists(ctx, myAssettwoId);
        if (exists) {
            throw new Error(`The my assettwo ${myAssettwoId} already exists`);
        }
        const myAssettwo = new MyAssettwo();
        myAssettwo.value = value;
        const buffer = Buffer.from(JSON.stringify(myAssettwo));
        await ctx.stub.putState(myAssettwoId, buffer);
    }

    @Transaction(false)
    @Returns('MyAssettwo')
    public async readMyAssettwo(ctx: Context, myAssettwoId: string): Promise<MyAssettwo> {
        const exists = await this.myAssettwoExists(ctx, myAssettwoId);
        if (!exists) {
            throw new Error(`The my assettwo ${myAssettwoId} does not exist`);
        }
        const buffer = await ctx.stub.getState(myAssettwoId);
        const myAssettwo = JSON.parse(buffer.toString()) as MyAssettwo;
        return myAssettwo;
    }

    @Transaction()
    public async updateMyAssettwo(ctx: Context, myAssettwoId: string, newValue: string): Promise<void> {
        const exists = await this.myAssettwoExists(ctx, myAssettwoId);
        if (!exists) {
            throw new Error(`The my assettwo ${myAssettwoId} does not exist`);
        }
        const myAssettwo = new MyAssettwo();
        myAssettwo.value = newValue;
        const buffer = Buffer.from(JSON.stringify(myAssettwo));
        await ctx.stub.putState(myAssettwoId, buffer);
    }

    @Transaction()
    public async deleteMyAssettwo(ctx: Context, myAssettwoId: string): Promise<void> {
        const exists = await this.myAssettwoExists(ctx, myAssettwoId);
        if (!exists) {
            throw new Error(`The my assettwo ${myAssettwoId} does not exist`);
        }
        await ctx.stub.deleteState(myAssettwoId);
    }

}
