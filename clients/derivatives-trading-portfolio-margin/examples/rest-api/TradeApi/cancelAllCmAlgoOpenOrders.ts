import {
    DerivativesTradingPortfolioMargin,
    DERIVATIVES_TRADING_PORTFOLIO_MARGIN_REST_API_PROD_URL,
} from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? DERIVATIVES_TRADING_PORTFOLIO_MARGIN_REST_API_PROD_URL,
};
const client = new DerivativesTradingPortfolioMargin({ configurationRestAPI });

async function cancelAllCmAlgoOpenOrders() {
    try {
        const response = await client.restAPI.cancelAllCmAlgoOpenOrders({
            symbol: 'BTCUSD_PERP',
        });

        const rateLimits = response.rateLimits!;
        console.log('cancelAllCmAlgoOpenOrders() rate limits:', rateLimits);

        const data = await response.data();
        console.log('cancelAllCmAlgoOpenOrders() response:', data);
    } catch (error) {
        console.error('cancelAllCmAlgoOpenOrders() error:', error);
    }
}

cancelAllCmAlgoOpenOrders();
