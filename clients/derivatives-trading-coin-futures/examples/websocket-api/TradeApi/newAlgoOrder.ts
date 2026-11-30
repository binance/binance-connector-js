import {
    DerivativesTradingCoinFutures,
    DerivativesTradingCoinFuturesWebsocketAPI,
    DERIVATIVES_TRADING_COIN_FUTURES_WS_API_PROD_URL,
} from '../../../src';

const configurationWebsocketAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    wsURL: process.env.WS_API_URL ?? DERIVATIVES_TRADING_COIN_FUTURES_WS_API_PROD_URL,
};
const client = new DerivativesTradingCoinFutures({ configurationWebsocketAPI });

async function newAlgoOrder() {
    let connection: DerivativesTradingCoinFuturesWebsocketAPI.WebsocketAPIConnection | undefined;

    try {
        connection = await client.websocketAPI.connect();

        const response = await connection.newAlgoOrder({
            algoType:
                DerivativesTradingCoinFuturesWebsocketAPI.NewAlgoOrderAlgoTypeEnum.CONDITIONAL,
            symbol: 'BTCUSD_PERP',
            side: DerivativesTradingCoinFuturesWebsocketAPI.NewAlgoOrderSideEnum.BUY,
            type: DerivativesTradingCoinFuturesWebsocketAPI.NewAlgoOrderTypeEnum.STOP_MARKET,
        });

        const rateLimits = response.rateLimits!;
        console.log('newAlgoOrder() rate limits:', rateLimits);

        const data = response.data;
        console.log('newAlgoOrder() response:', data);
    } catch (error) {
        console.error('newAlgoOrder() error:', error);
    } finally {
        await connection!.disconnect();
    }
}

newAlgoOrder();
