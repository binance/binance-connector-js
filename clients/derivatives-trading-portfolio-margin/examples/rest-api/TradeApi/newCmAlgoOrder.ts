import {
    DerivativesTradingPortfolioMargin,
    DerivativesTradingPortfolioMarginRestAPI,
    DERIVATIVES_TRADING_PORTFOLIO_MARGIN_REST_API_PROD_URL,
} from '../../../src';

const configurationRestAPI = {
    apiKey: process.env.API_KEY ?? '',
    apiSecret: process.env.API_SECRET ?? '',
    basePath: process.env.BASE_PATH ?? DERIVATIVES_TRADING_PORTFOLIO_MARGIN_REST_API_PROD_URL,
};
const client = new DerivativesTradingPortfolioMargin({ configurationRestAPI });

async function newCmAlgoOrder() {
    try {
        const response = await client.restAPI.newCmAlgoOrder({
            algoType:
                DerivativesTradingPortfolioMarginRestAPI.NewCmAlgoOrderAlgoTypeEnum.CONDITIONAL,
            symbol: 'BTCUSD_PERP',
            side: DerivativesTradingPortfolioMarginRestAPI.NewCmAlgoOrderSideEnum.SELL,
            type: DerivativesTradingPortfolioMarginRestAPI.NewCmAlgoOrderTypeEnum.TAKE_PROFIT,
        });

        const rateLimits = response.rateLimits!;
        console.log('newCmAlgoOrder() rate limits:', rateLimits);

        const data = await response.data();
        console.log('newCmAlgoOrder() response:', data);
    } catch (error) {
        console.error('newCmAlgoOrder() error:', error);
    }
}

newCmAlgoOrder();
