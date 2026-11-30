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

async function cancelAlgoOrder() {
    let connection: DerivativesTradingCoinFuturesWebsocketAPI.WebsocketAPIConnection | undefined;

    try {
        connection = await client.websocketAPI.connect();

        const response = await connection.cancelAlgoOrder();

        const rateLimits = response.rateLimits!;
        console.log('cancelAlgoOrder() rate limits:', rateLimits);

        const data = response.data;
        console.log('cancelAlgoOrder() response:', data);
    } catch (error) {
        console.error('cancelAlgoOrder() error:', error);
    } finally {
        await connection!.disconnect();
    }
}

cancelAlgoOrder();
