/*
 * SPDX-License-Identifier: Apache-2.0
 */

import { Context, Contract, Info, Returns, Transaction } from 'fabric-contract-api';
import { MyAssetone } from './my-assetone';

@Info({title: 'MyAssetoneContract', description: 'My Smart Contract' })
export class MyAssetoneContract extends Contract {

    @Transaction(false)
    @Returns('boolean')
    public async myAssetoneExists(ctx: Context, myAssetoneId: string): Promise<boolean> {
        const buffer = await ctx.stub.getState(myAssetoneId);
        return (!!buffer && buffer.length > 0);
    }

    @Transaction()
    public async createMyAssetone(ctx: Context, myAssetoneId: string, value: string): Promise<void> {
        const exists = await this.myAssetoneExists(ctx, myAssetoneId);
        if (exists) {
            throw new Error(`The my assetone ${myAssetoneId} already exists`);
        }
        const myAssetone = new MyAssetone();
        myAssetone.value = value;
        const buffer = Buffer.from(JSON.stringify(myAssetone));
        await ctx.stub.putState(myAssetoneId, buffer);
    }

    @Transaction(false)
    @Returns('MyAssetone')
    public async readMyAssetone(ctx: Context, myAssetoneId: string): Promise<MyAssetone> {
        const exists = await this.myAssetoneExists(ctx, myAssetoneId);
        if (!exists) {
            throw new Error(`The my assetone ${myAssetoneId} does not exist`);
        }
        const buffer = await ctx.stub.getState(myAssetoneId);
        const myAssetone = JSON.parse(buffer.toString()) as MyAssetone;
        return myAssetone;
    }

    @Transaction()
    public async updateMyAssetone(ctx: Context, myAssetoneId: string, newValue: string): Promise<void> {
        const exists = await this.myAssetoneExists(ctx, myAssetoneId);
        if (!exists) {
            throw new Error(`The my assetone ${myAssetoneId} does not exist`);
        }
        const myAssetone = new MyAssetone();
        myAssetone.value = newValue;
        const buffer = Buffer.from(JSON.stringify(myAssetone));
        await ctx.stub.putState(myAssetoneId, buffer);
    }

    @Transaction()
    public async deleteMyAssetone(ctx: Context, myAssetoneId: string): Promise<void> {
        const exists = await this.myAssetoneExists(ctx, myAssetoneId);
        if (!exists) {
            throw new Error(`The my assetone ${myAssetoneId} does not exist`);
        }
        await ctx.stub.deleteState(myAssetoneId);
    }

}
