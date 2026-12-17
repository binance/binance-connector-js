import { Wallet, WALLET_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? WALLET_REST_API_PROD_URL,
};
const client = new Wallet({ configurationRestAPI });

async function cancelWithdraw() {
    try {
        const response = await client.restAPI.cancelWithdraw({
            id: 'b6ae22b3aa844210a7041aee7589627c',
        });

        const rateLimits = response.rateLimits!;
        console.log('cancelWithdraw() rate limits:', rateLimits);

        const data = await response.data();
        console.log('cancelWithdraw() response:', data);
    } catch (error) {
        console.error('cancelWithdraw() error:', error);
    }
}

cancelWithdraw();
