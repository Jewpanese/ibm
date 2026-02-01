/*
 * SPDX-License-Identifier: Apache-2.0
 */

import { Context } from 'fabric-contract-api';
import { ChaincodeStub, ClientIdentity } from 'fabric-shim';
import { MyAssettwoContract } from '.';

import * as chai from 'chai';
import * as chaiAsPromised from 'chai-as-promised';
import * as sinon from 'sinon';
import * as sinonChai from 'sinon-chai';
import winston = require('winston');

chai.should();
chai.use(chaiAsPromised);
chai.use(sinonChai);

class TestContext implements Context {
    public stub: sinon.SinonStubbedInstance<ChaincodeStub> = sinon.createStubInstance(ChaincodeStub);
    public clientIdentity: sinon.SinonStubbedInstance<ClientIdentity> = sinon.createStubInstance(ClientIdentity);
    public logging = {
        getLogger: sinon.stub().returns(sinon.createStubInstance(winston.createLogger().constructor)),
        setLevel: sinon.stub(),
     };
}

describe('MyAssettwoContract', () => {

    let contract: MyAssettwoContract;
    let ctx: TestContext;

    beforeEach(() => {
        contract = new MyAssettwoContract();
        ctx = new TestContext();
        ctx.stub.getState.withArgs('1001').resolves(Buffer.from('{"value":"my assettwo 1001 value"}'));
        ctx.stub.getState.withArgs('1002').resolves(Buffer.from('{"value":"my assettwo 1002 value"}'));
    });

    describe('#myAssettwoExists', () => {

        it('should return true for a my assettwo', async () => {
            await contract.myAssettwoExists(ctx, '1001').should.eventually.be.true;
        });

        it('should return false for a my assettwo that does not exist', async () => {
            await contract.myAssettwoExists(ctx, '1003').should.eventually.be.false;
        });

    });

    describe('#createMyAssettwo', () => {

        it('should create a my assettwo', async () => {
            await contract.createMyAssettwo(ctx, '1003', 'my assettwo 1003 value');
            ctx.stub.putState.should.have.been.calledOnceWithExactly('1003', Buffer.from('{"value":"my assettwo 1003 value"}'));
        });

        it('should throw an error for a my assettwo that already exists', async () => {
            await contract.createMyAssettwo(ctx, '1001', 'myvalue').should.be.rejectedWith(/The my assettwo 1001 already exists/);
        });

    });

    describe('#readMyAssettwo', () => {

        it('should return a my assettwo', async () => {
            await contract.readMyAssettwo(ctx, '1001').should.eventually.deep.equal({ value: 'my assettwo 1001 value' });
        });

        it('should throw an error for a my assettwo that does not exist', async () => {
            await contract.readMyAssettwo(ctx, '1003').should.be.rejectedWith(/The my assettwo 1003 does not exist/);
        });

    });

    describe('#updateMyAssettwo', () => {

        it('should update a my assettwo', async () => {
            await contract.updateMyAssettwo(ctx, '1001', 'my assettwo 1001 new value');
            ctx.stub.putState.should.have.been.calledOnceWithExactly('1001', Buffer.from('{"value":"my assettwo 1001 new value"}'));
        });

        it('should throw an error for a my assettwo that does not exist', async () => {
            await contract.updateMyAssettwo(ctx, '1003', 'my assettwo 1003 new value').should.be.rejectedWith(/The my assettwo 1003 does not exist/);
        });

    });

    describe('#deleteMyAssettwo', () => {

        it('should delete a my assettwo', async () => {
            await contract.deleteMyAssettwo(ctx, '1001');
            ctx.stub.deleteState.should.have.been.calledOnceWithExactly('1001');
        });

        it('should throw an error for a my assettwo that does not exist', async () => {
            await contract.deleteMyAssettwo(ctx, '1003').should.be.rejectedWith(/The my assettwo 1003 does not exist/);
        });

    });

});
