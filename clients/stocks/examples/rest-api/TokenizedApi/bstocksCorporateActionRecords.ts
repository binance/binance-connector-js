import { Stocks, STOCKS_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? STOCKS_REST_API_PROD_URL,
};
const client = new Stocks({ configurationRestAPI });

async function bstocksCorporateActionRecords() {
    try {
        const response = await client.restAPI.bstocksCorporateActionRecords({
            limit: 20,
        });

        const rateLimits = response.rateLimits!;
        console.log('bstocksCorporateActionRecords() rate limits:', rateLimits);

        const data = await response.data();
        console.log('bstocksCorporateActionRecords() response:', data);
    } catch (error) {
        console.error('bstocksCorporateActionRecords() error:', error);
    }
}

bstocksCorporateActionRecords();
