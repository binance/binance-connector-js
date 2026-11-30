import {
    DerivativesTradingCoinFutures,
    DerivativesTradingCoinFuturesRestAPI,
    DERIVATIVES_TRADING_COIN_FUTURES_REST_API_PROD_URL,
} from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? DERIVATIVES_TRADING_COIN_FUTURES_REST_API_PROD_URL,
};
const client = new DerivativesTradingCoinFutures({ configurationRestAPI });

async function newAlgoOrder() {
    try {
        const response = await client.restAPI.newAlgoOrder({
            algoType: DerivativesTradingCoinFuturesRestAPI.NewAlgoOrderAlgoTypeEnum.CONDITIONAL,
            symbol: 'BTCUSD_PERP',
            side: DerivativesTradingCoinFuturesRestAPI.NewAlgoOrderSideEnum.BUY,
            type: DerivativesTradingCoinFuturesRestAPI.NewAlgoOrderTypeEnum.STOP_MARKET,
        });

        const rateLimits = response.rateLimits!;
        console.log('newAlgoOrder() rate limits:', rateLimits);

        const data = await response.data();
        console.log('newAlgoOrder() response:', data);
    } catch (error) {
        console.error('newAlgoOrder() error:', error);
    }
}

newAlgoOrder();
