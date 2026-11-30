import { Stocks, STOCKS_REST_API_PROD_URL } from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? STOCKS_REST_API_PROD_URL,
};
const client = new Stocks({ configurationRestAPI });

async function corporateActionRecords() {
    try {
        const response = await client.restAPI.corporateActionRecords({
            limit: 20,
        });

        const rateLimits = response.rateLimits!;
        console.log('corporateActionRecords() rate limits:', rateLimits);

        const data = await response.data();
        console.log('corporateActionRecords() response:', data);
    } catch (error) {
        console.error('corporateActionRecords() error:', error);
    }
}

corporateActionRecords();
