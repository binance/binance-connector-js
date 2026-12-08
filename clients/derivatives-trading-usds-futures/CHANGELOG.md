# Changelog

## 39.0.9 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 39.0.8 - 2026-12-04

### Changed (4)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

#### REST API

- Modified response for `tradingSchedule()` (`GET /fapi/v1/tradingSchedule`):
  - `marketSchedules`: property `TW_EQUITY` added

- Modified response field `marketSchedules`:
  - property `TW_EQUITY` added
  - affected events:
    - `tradingScheduleResponse`

## 39.0.7 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 39.0.6 - 2026-11-24

### Changed (1)

#### WebSocket API

- Modified parameter `timeInForce`:
  - enum added: `GTX`, `GTD`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)

## 39.0.5 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 39.0.4 - 2026-11-12

### Changed (1)

#### WebSocket Streams

- Modified response field `o`:
  - property `spv` added
  - property `splv` added
  - property `spt` added
  - affected events:
    - `UserDataStreamEventsResponse`
    - `algoUpdate`

## 39.0.3 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 39.0.2 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 39.0.1 - 2026-10-19

### Changed (2)

- Update `@binance/common` library to version `2.5.1`.

#### REST API

- Modified parameter `interval`:
  - enum added: `1s`
  - affected methods:
    - `continuousContractKlineCandlestickData()` (`GET /fapi/v1/continuousKlines`)

## 39.0.0 - 2026-10-15

### Changed (3)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

#### REST API

- Deleted parameter `page`
  - affected methods:
    - `getIncomeHistory()` (`GET /fapi/v1/income`)

## 38.1.2 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 38.1.1 - 2026-09-21

### Changed (2)

#### REST API

- Modified response for `tradingSchedule()` (`GET /fapi/v1/tradingSchedule`):
  - `marketSchedules`: property `FX` added

- Modified response field `marketSchedules`:
  - property `FX` added
  - affected events:
    - `tradingScheduleResponse`

## 38.1.0 - 2026-09-16

### Changed (2)

#### REST API

- Added parameter `reduceOnly`
  - affected methods:
    - `modifyOrder()` (`PUT /fapi/v1/order`)
#### WebSocket API

- Added parameter `reduceOnly`
  - affected methods:
    - `modifyOrder()` (`order.modify` method)

## 38.0.6 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 38.0.5 - 2026-09-10

### Changed (1)

#### REST API

- Modified parameter `incomeType`:
  - enum added: `SPECIAL_FUNDING_FEE`
  - affected methods:
    - `getIncomeHistory()` (`GET /fapi/v1/income`)

## 38.0.4 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 38.0.3 - 2026-08-25

### Changed (3)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

#### REST API

- Modified parameter `symbol`:
  - required: `true` → `false`
  - affected methods:
    - `allOrders()` (`GET /fapi/v1/allOrders`)

## 38.0.2 - 2026-08-17

### Changed (2)

#### REST API

- Modified response for `tradingSchedule()` (`GET /fapi/v1/tradingSchedule`):
  - `marketSchedules`: property `CN_EQUITY` added

- Modified response field `marketSchedules`:
  - property `CN_EQUITY` added
  - affected events:
    - `tradingScheduleResponse`

## 38.0.1 - 2026-08-07

### Changed (2)

#### WebSocket Streams

- Modified response field `a`:
  - property `S` added
  - affected events:
    - `UserDataStreamEventsResponse`
    - `accountUpdate`
- Modified response field `o`:
  - property `ia` added
  - affected events:
    - `UserDataStreamEventsResponse`
    - `algoUpdate`

## 38.0.0 - 2026-08-05

### Changed (3)

#### REST API

- Modified response for `allOrders()` (`GET /fapi/v1/allOrders`):
  - items: property `pair` added
  - items: property `cumBase` added
  - items: item property `pair` added
  - items: item property `cumBase` added

- Modified response for `usersForceOrders()` (`GET /fapi/v1/forceOrders`):
  - items: property `cumBase` added
  - items: property `pair` added
  - items: item property `cumBase` added
  - items: item property `pair` added

- Modified response for `accountTradeList()` (`GET /fapi/v1/userTrades`):
  - items: property `pair` added
  - items: property `baseQty` added
  - items: property `marginAsset` added
  - items: item property `pair` added
  - items: item property `baseQty` added
  - items: item property `marginAsset` added

## 37.0.0 - 2026-07-24

### Changed (1)

#### REST API

- Modified response for `getFundingRateHistory()` (`GET /fapi/v1/fundingRate`):
  - items: property `rateType` added
  - items: item property `rateType` added

## 36.0.0 - 2026-07-22

### Changed (7)

#### REST API

- Added parameter `modifyId`
  - affected methods:
    - `modifyOrder()` (`PUT /fapi/v1/order`)
- Modified parameter `batchOrders`:
  - items: property `modifyId` added
  - items: item property `modifyId` added
  - affected methods:
    - `modifyMultipleOrders()` (`PUT /fapi/v1/batchOrders`)
- Modified response for `modifyMultipleOrders()` (`PUT /fapi/v1/batchOrders`):
  - items: property `modifyId` added
  - items: item property `modifyId` added

- Modified response for `modifyOrder()` (`PUT /fapi/v1/order`):
  - property `modifyId` added

- Modified response for `getOrderModifyHistory()` (`GET /fapi/v1/orderAmendment`):
  - items.`amendment`: property `modifyId` added
  - items.`amendment`: property `modifyId` added

#### WebSocket API

- Added parameter `modifyId`
  - affected methods:
    - `modifyOrder()` (`order.modify` method)
- Modified response for `modifyOrder()` (`order.modify` method):
  - `result`: property `modifyId` added

## 35.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 35.0.0 - 2026-07-16

### Changed (1)

#### REST API

- Modified response for `tradingSchedule()` (`GET /fapi/v1/tradingSchedule`):
  - `marketSchedules`: property `HK_EQUITY` added

## 34.0.0 - 2026-07-15

### Changed (9)

#### REST API

- Modified response for `cancelMultipleOrders()` (`DELETE /fapi/v1/batchOrders`):
  - items: property `cumQuote` deleted
  - items: item property `cumQuote` deleted

- Modified response for `placeMultipleOrders()` (`POST /fapi/v1/batchOrders`):
  - items: property `avgPrice` deleted
  - items: property `cumQuote` deleted
  - items: item property `avgPrice` deleted
  - items: item property `cumQuote` deleted

- Modified response for `modifyMultipleOrders()` (`PUT /fapi/v1/batchOrders`):
  - items: property `avgPrice` deleted
  - items: property `cumBase` deleted
  - items: item property `avgPrice` deleted
  - items: item property `cumBase` deleted

- Modified response for `cancelOrder()` (`DELETE /fapi/v1/order`):
  - property `cumQuote` deleted
  - property `avgPrice` deleted

- Modified response for `newOrder()` (`POST /fapi/v1/order`):
  - property `avgPrice` deleted
  - property `cumQuote` deleted

- Modified response for `modifyOrder()` (`PUT /fapi/v1/order`):
  - property `avgPrice` deleted
  - property `cumBase` deleted

#### WebSocket API

- Modified response for `cancelOrder()` (`order.cancel` method):
  - `result`: property `cumQuote` deleted

- Modified response for `modifyOrder()` (`order.modify` method):
  - `result`: property `cumQuote` deleted
  - `result`: property `avgPrice` deleted

- Modified response for `newOrder()` (`order.place` method):
  - `result`: property `avgPrice` deleted
  - `result`: property `cumQuote` deleted

## 33.0.0 - 2026-07-13

### Changed (56)

#### REST API

- Modified parameter `algoType`:
  - enum added: `CONDITIONAL`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
- Modified parameter `batchOrders`:
  - items.`goodTillDate`: type `string` → `integer`
  - items.`price`: type `string` → `number`
  - items.`priceMatch`: enum removed: `NONE`
  - items.`quantity`: type `string` → `number`
  - items.`reduceOnly`: enum added: `true`, `false`
  - items.`selfTradePreventionMode`: enum added: `NONE`
  - items.`type`: enum added: `LIMIT`, `MARKET`, `STOP`, `STOP_MARKET`, `TAKE_PROFIT`, `TAKE_PROFIT_MARKET`, `TRAILING_STOP_MARKET`
  - items.`goodTillDate`: type `string` → `integer`
  - items.`price`: type `string` → `number`
  - items.`priceMatch`: enum removed: `NONE`
  - items.`quantity`: type `string` → `number`
  - items.`reduceOnly`: enum added: `true`, `false`
  - items.`selfTradePreventionMode`: enum added: `NONE`
  - items.`type`: enum added: `LIMIT`, `MARKET`, `STOP`, `STOP_MARKET`, `TAKE_PROFIT`, `TAKE_PROFIT_MARKET`, `TRAILING_STOP_MARKET`
  - affected methods:
    - `placeMultipleOrders()` (`POST /fapi/v1/batchOrders`)
- Modified parameter `batchOrders`:
  - items: property `timestamp` added
  - items.`orderId`: type `string` → `integer`
  - items.`price`: type `string` → `number`
  - items.`priceMatch`: enum removed: `NONE`
  - items.`quantity`: type `string` → `number`
  - items.`recvWindow`: type `string` → `integer`
  - items.`stopPrice`: type `string` → `number`
  - items: item property `timestamp` added
  - items.`orderId`: type `string` → `integer`
  - items.`price`: type `string` → `number`
  - items.`priceMatch`: enum removed: `NONE`
  - items.`quantity`: type `string` → `number`
  - items.`recvWindow`: type `string` → `integer`
  - items.`stopPrice`: type `string` → `number`
  - affected methods:
    - `modifyMultipleOrders()` (`PUT /fapi/v1/batchOrders`)
- Modified parameter `closePosition`:
  - enum added: `true`, `false`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified parameter `contractType`:
  - enum removed: `CURRENT_MONTH`, `NEXT_MONTH`, `PERPETUAL_DELIVERING`
  - enum added: `TRADIFI_PERPETUAL`
  - affected methods:
    - `continuousContractKlineCandlestickData()` (`GET /fapi/v1/continuousKlines`)
- Modified parameter `contractType`:
  - enum removed: `CURRENT_MONTH`, `NEXT_MONTH`, `PERPETUAL_DELIVERING`
  - affected methods:
    - `basis()` (`GET /futures/data/basis`)
- Modified parameter `incomeType`:
  - enum added: `TRANSFER`, `WELCOME_BONUS`, `REALIZED_PNL`, `FUNDING_FEE`, `COMMISSION`, `INSURANCE_CLEAR`, `REFERRAL_KICKBACK`, `COMMISSION_REBATE`, `API_REBATE`, `CONTEST_REWARD`, `CROSS_COLLATERAL_TRANSFER`, `OPTIONS_PREMIUM_FEE`, `OPTIONS_SETTLE_PROFIT`, `INTERNAL_TRANSFER`, `AUTO_EXCHANGE`, `DELIVERED_SETTELMENT`, `COIN_SWAP_DEPOSIT`, `COIN_SWAP_WITHDRAW`, `POSITION_LIMIT_INCREASE_FEE`, `STRATEGY_UMFUTURES_TRANSFER`, `FEE_RETURN`, `BFUSD_REWARD`
  - affected methods:
    - `getIncomeHistory()` (`GET /fapi/v1/income`)
- Modified parameter `interval`:
  - enum removed: `1s`
  - affected methods:
    - `continuousContractKlineCandlestickData()` (`GET /fapi/v1/continuousKlines`)
    - `indexPriceKlineCandlestickData()` (`GET /fapi/v1/indexPriceKlines`)
    - `klineCandlestickData()` (`GET /fapi/v1/klines`)
    - `markPriceKlineCandlestickData()` (`GET /fapi/v1/markPriceKlines`)
    - `premiumIndexKlineData()` (`GET /fapi/v1/premiumIndexKlines`)
- Modified parameter `orderIdList`:
  - maxLength `null` → `10`
  - affected methods:
    - `cancelMultipleOrders()` (`DELETE /fapi/v1/batchOrders`)
- Modified parameter `origClientOrderIdList`:
  - maxLength `null` → `10`
  - affected methods:
    - `cancelMultipleOrders()` (`DELETE /fapi/v1/batchOrders`)
- Modified parameter `positionSide`:
  - enum removed: `BOTH`, `LONG`, `SHORT`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `newOrder()` (`POST /fapi/v1/order`)
    - `modifyIsolatedPositionMargin()` (`POST /fapi/v1/positionMargin`)
- Modified parameter `priceMatch`:
  - enum removed: `NONE`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `newOrder()` (`POST /fapi/v1/order`)
    - `modifyOrder()` (`PUT /fapi/v1/order`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified parameter `priceProtect`:
  - enum added: `true`, `false`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified parameter `reduceOnly`:
  - enum added: `true`, `false`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `newOrder()` (`POST /fapi/v1/order`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified parameter `selfTradePreventionMode`:
  - enum added: `NONE`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified parameter `type`:
  - enum added: `LIMIT`, `MARKET`, `STOP`, `STOP_MARKET`, `TAKE_PROFIT`, `TAKE_PROFIT_MARKET`, `TRAILING_STOP_MARKET`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
- Modified parameter `type`:
  - enum added: `LIMIT`, `MARKET`, `STOP`, `STOP_MARKET`, `TAKE_PROFIT`, `TAKE_PROFIT_MARKET`, `TRAILING_STOP_MARKET`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified parameter `type`:
  - type `string` → `integer`
  - affected methods:
    - `modifyIsolatedPositionMargin()` (`POST /fapi/v1/positionMargin`)
- Modified parameter `type`:
  - type `integer` → `string`
  - affected methods:
    - `getPositionMarginChangeHistory()` (`GET /fapi/v1/positionMargin/history`)
- Modified response for `orderBook()` (`GET /fapi/v1/depth`):
  - `asks`.items: minItems `0` → `2`
  - `asks`.items: maxItems `null` → `2`
  - `bids`.items: minItems `0` → `2`
  - `bids`.items: maxItems `null` → `2`

- Modified response for `queryInsuranceFundBalanceSnapshot()` (`GET /fapi/v1/insuranceBalance`):
  - oneOf modified

- Modified response for `notionalAndLeverageBrackets()` (`GET /fapi/v1/leverageBracket`):
  - oneOf modified

- Modified response for `queryOrder()` (`GET /fapi/v1/order`):
  - property `goodTillDate` added
  - property `selfTradePreventionMode` added
  - property `priceMatch` added

- Modified response for `markPrice()` (`GET /fapi/v1/premiumIndex`):
  - oneOf modified

- Modified response for `rpiOrderBook()` (`GET /fapi/v1/rpiDepth`):
  - `asks`.items: minItems `0` → `2`
  - `asks`.items: maxItems `null` → `2`
  - `bids`.items: minItems `0` → `2`
  - `bids`.items: maxItems `null` → `2`

- Modified response for `adlRisk()` (`GET /fapi/v1/symbolAdlRisk`):
  - oneOf modified

- Modified response for `ticker24hrPriceChangeStatistics()` (`GET /fapi/v1/ticker/24hr`):
  - oneOf modified

- Modified response for `symbolOrderBookTicker()` (`GET /fapi/v1/ticker/bookTicker`):
  - oneOf modified

- Modified response for `symbolPriceTicker()` (`GET /fapi/v1/ticker/price`):
  - oneOf modified

- Modified response for `symbolPriceTickerV2()` (`GET /fapi/v2/ticker/price`):
  - oneOf modified

- Modified response for `longShortRatio()` (`GET /futures/data/globalLongShortAccountRatio`):
  - items.`timestamp`: type `string` → `integer`
  - items.`timestamp`: type `string` → `integer`

- Modified response for `openInterestStatistics()` (`GET /futures/data/openInterestHist`):
  - items.`timestamp`: type `string` → `integer`
  - items.`timestamp`: type `string` → `integer`

- Modified response for `takerBuySellVolume()` (`GET /futures/data/takerlongshortRatio`):
  - items.`timestamp`: type `string` → `integer`
  - items.`timestamp`: type `string` → `integer`

- Modified response for `topTraderLongShortRatioAccounts()` (`GET /futures/data/topLongShortAccountRatio`):
  - items.`timestamp`: type `string` → `integer`
  - items.`timestamp`: type `string` → `integer`

- Modified response for `topTraderLongShortRatioPositions()` (`GET /futures/data/topLongShortPositionRatio`):
  - items.`timestamp`: type `string` → `integer`
  - items.`timestamp`: type `string` → `integer`

- Marked `symbolPriceTicker()` (`GET /fapi/v1/ticker/price`) as deprecated.

#### WebSocket API

- Modified parameter `algoType`:
  - enum added: `CONDITIONAL`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified parameter `closePosition`:
  - enum added: `true`, `false`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified parameter `priceMatch`:
  - enum removed: `NONE`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
    - `modifyOrder()` (`order.modify` method)
    - `newOrder()` (`order.place` method)
- Modified parameter `priceProtect`:
  - enum added: `true`, `false`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified parameter `reduceOnly`:
  - enum added: `true`, `false`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
    - `newOrder()` (`order.place` method)
- Modified parameter `selfTradePreventionMode`:
  - enum added: `NONE`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified parameter `selfTradePreventionMode`:
  - enum added: `NONE`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Modified parameter `timeInForce`:
  - enum removed: `GTX`, `GTD`, `RPI`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified parameter `type`:
  - enum added: `STOP_MARKET`, `TAKE_PROFIT_MARKET`, `STOP`, `TAKE_PROFIT`, `TRAILING_STOP_MARKET`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified parameter `type`:
  - enum added: `LIMIT`, `MARKET`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Modified response for `orderBook()` (`depth` method):
  - property `asks` added
  - property `bids` added
  - `result`: property `bids` deleted
  - `result`: property `asks` deleted

- Modified response for `queryOrder()` (`order.status` method):
  - `result`: property `selfTradePreventionMode` added
  - `result`: property `goodTillDate` added
  - `result`: property `priceMatch` added

- Modified response for `symbolOrderBookTicker()` (`ticker.book` method):
  - oneOf modified

- Modified response for `symbolPriceTicker()` (`ticker.price` method):
  - oneOf modified

#### WebSocket Streams

- Modified parameter `contractType`:
  - enum added: `perpetual`, `current_quarter`, `next_quarter`, `tradifi_perpetual`
  - affected methods:
    - `continuousContractKlineCandlestickStreams()` (`<pair>_<contractType>@continuousKline_<interval>` stream)
- Modified parameter `interval`:
  - enum added: `1s`, `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M`
  - affected methods:
    - `continuousContractKlineCandlestickStreams()` (`<pair>_<contractType>@continuousKline_<interval>` stream)
- Modified parameter `interval`:
  - enum added: `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M`
  - affected methods:
    - `klineCandlestickStreams()` (`<symbol>@kline_<interval>` stream)
- Modified parameter `levels`:
  - type `integer` → `string`
  - enum added: `5`, `10`, `20`
  - affected methods:
    - `partialBookDepthStreams()` (`<symbol>@depth<levels>@<updateSpeed>` stream)
- Modified parameter `updateSpeed`:
  - enum added: `1s`
  - affected methods:
    - `markPriceStreamForAllMarket()` (`!markPrice@arr@<updateSpeed>` stream)
    - `markPriceStream()` (`<symbol>@markPrice@<updateSpeed>` stream)
- Modified parameter `updateSpeed`:
  - enum added: `100ms`, `500ms`
  - affected methods:
    - `partialBookDepthStreams()` (`<symbol>@depth<levels>@<updateSpeed>` stream)
    - `diffBookDepthStreams()` (`<symbol>@depth@<updateSpeed>` stream)

## 32.0.0 - 2026-06-22

### Changed (1)

#### WebSocket Streams

- Modified response for `individualSymbolBookTickerStreams()` (`<symbol>@bookTicker` stream):
  - property `ps` added

## 31.0.1 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 31.0.0 - 2026-06-10

### Changed (15)

#### REST API

- Modified response for `assetIndex()` (`GET /fapi/v1/assetIndex`):
  - oneOf added 2 schema(s)
  - oneOf removed 2 schema(s)

#### WebSocket Streams

- Modified response for `allBookTickersStream()` (`!bookTicker` stream):
  - property `ps` added
  - property `st` added

- Modified response for `contractInfoStream()` (`!contractInfo` stream):
  - property `st` added
  - property `ps` deleted

- Modified response for `allMarketLiquidationOrderStreams()` (`!forceOrder@arr` stream):
  - property `st` added
  - property `ps` added

- Modified response for `markPriceStreamForAllMarket()` (`!markPrice@arr@<updateSpeed>` stream):
  - items: property `st` added
  - items: item property `st` added

- Modified response for `allMarketMiniTickersStream()` (`!miniTicker@arr` stream):
  - items: property `ps` added
  - items: property `st` added
  - items: item property `ps` added
  - items: item property `st` added

- Modified response for `allMarketTickersStreams()` (`!ticker@arr` stream):
  - items: property `ps` added
  - items: property `st` added
  - items: item property `ps` added
  - items: item property `st` added

- Modified response for `aggregateTradeStreams()` (`<symbol>@aggTrade` stream):
  - property `st` added

- Modified response for `individualSymbolBookTickerStreams()` (`<symbol>@bookTicker` stream):
  - property `st` added

- Modified response for `partialBookDepthStreams()` (`<symbol>@depth<levels>@<updateSpeed>` stream):
  - property `ps` added
  - property `st` added

- Modified response for `diffBookDepthStreams()` (`<symbol>@depth@<updateSpeed>` stream):
  - property `ps` added
  - property `st` added

- Modified response for `markPriceStream()` (`<symbol>@markPrice@<updateSpeed>` stream):
  - property `st` added

- Modified response for `individualSymbolMiniTickerStream()` (`<symbol>@miniTicker` stream):
  - property `st` added
  - property `ps` added

- Modified response for `rpiDiffBookDepthStreams()` (`<symbol>@rpiDepth@500ms` stream):
  - property `st` added
  - property `ps` added

- Modified response for `individualSymbolTickerStreams()` (`<symbol>@ticker` stream):
  - property `st` added
  - property `ps` added

## 30.0.0 - 2026-06-05

### Changed (9)

#### REST API

- Modified response for `compressedAggregateTradesList()` (`GET /fapi/v1/aggTrades`):
  - items: property `nq` added
  - items: item property `nq` added

- Modified response for `queryAlgoOrder()` (`GET /fapi/v1/algoOrder`):
  - property `actualQty` added
  - property `actualType` added
  - property `tpTriggerPrice` deleted
  - property `slTriggerPrice` deleted
  - property `tpPrice` deleted
  - property `slPrice` deleted

- Modified response for `tradingSchedule()` (`GET /fapi/v1/tradingSchedule`):
  - `marketSchedules`: property `KR_EQUITY` added

#### WebSocket API

- Deleted parameter `activationPrice`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Deleted parameter `callbackRate`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Deleted parameter `closePosition`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Deleted parameter `priceProtect`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Deleted parameter `stopPrice`
  - affected methods:
    - `newOrder()` (`order.place` method)
- Deleted parameter `workingType`
  - affected methods:
    - `newOrder()` (`order.place` method)

## 29.0.2 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 29.0.1 - 2026-05-21

### Changed (2)

- Update `@binance/common` library to version `2.3.14`.
- Resolve security vulnerabilities on `ws`.

## 29.0.0 - 2026-05-12

### Changed (1)

#### WebSocket Streams

- Modified response for `Listenkeyexpired`:
  - `E`: type `string` → `integer`

## 28.0.1 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 28.0.0 - 2026-04-20

### Changed (3)

#### REST API

- Deleted parameter `page`
  - affected methods:
    - `queryAllAlgoOrders()` (`GET /fapi/v1/allAlgoOrders`)
- Modified parameter `interval`:
  - enum added: `1s`
  - affected methods:
    - `continuousContractKlineCandlestickData()` (`GET /fapi/v1/continuousKlines`)
    - `indexPriceKlineCandlestickData()` (`GET /fapi/v1/indexPriceKlines`)
    - `klineCandlestickData()` (`GET /fapi/v1/klines`)
    - `markPriceKlineCandlestickData()` (`GET /fapi/v1/markPriceKlines`)
    - `premiumIndexKlineData()` (`GET /fapi/v1/premiumIndexKlines`)
- Modified parameter `limit`:
  - required: `true` → `false`
  - affected methods:
    - `basis()` (`GET /futures/data/basis`)

## 27.0.0 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 26.0.4 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 26.0.3 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 26.0.2 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 26.0.1 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 26.0.0 - 2026-03-19

### Changed (4)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

#### WebSocket Streams

- Modified response for `markPriceStreamForAllMarket()` (`!markPrice@arr@<updateSpeed>` stream):
  - items: property `ap` added
  - items: item property `ap` added

- Modified response for `markPriceStream()` (`<symbol>@markPrice@<updateSpeed>` stream):
  - property `ap` added

## 25.0.0 - 2026-03-13

### Changed (2)

- Update `@binance/common` library to version `2.3.5`.

#### REST API

- Modified response for `queryOrder()` (`GET /fapi/v1/order`):
  - property `cumQuote` added
  - property `side` added
  - property `clientOrderId` added
  - property `origType` added
  - property `priceProtect` added
  - property `updateTime` added
  - property `time` added
  - property `price` added
  - property `origQty` added
  - property `type` added
  - property `symbol` added
  - property `closePosition` added
  - property `workingType` added
  - property `stopPrice` added
  - property `reduceOnly` added
  - property `avgPrice` added
  - property `orderId` added
  - property `activatePrice` added
  - property `positionSide` added
  - property `executedQty` added
  - property `timeInForce` added
  - property `priceRate` added
  - property `result` deleted
  - property `id` deleted
  - `status`: type `integer` → `string`

## 24.0.0 - 2026-03-05

### Changed (2)

#### REST API

- Modified response for `exchangeInformation()` (`GET /fapi/v1/exchangeInfo`):
  - `symbols`.items: property `orderTypes` added
  - `symbols`.items: property `OrderType` deleted
  - `symbols`.items: item property `orderTypes` added
  - `symbols`.items: item property `OrderType` deleted

- Modified response for `cancelOrder()` (`DELETE /fapi/v1/order`):
  - property `avgPrice` added

## 23.0.3 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 23.0.2 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 23.0.1 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 23.0.0 - 2026-01-27

### Changed (6)

#### REST API

- Added parameter `newOrderRespType`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
- Modified parameter `batchOrders`:
  - items: property `stopPrice` added
  - items: item property `stopPrice` added
  - affected methods:
    - `modifyMultipleOrders()` (`PUT /fapi/v1/batchOrders`)
- Modified response for `placeMultipleOrders()` (`POST /fapi/v1/batchOrders`):
  - items: property `closePosition` added
  - items: item property `closePosition` added

- Modified response for `queryOrder()` (`GET /fapi/v1/order`):
  - property `id` added
  - property `result` added
  - property `cumQuote` deleted
  - property `origQty` deleted
  - property `orderId` deleted
  - property `priceRate` deleted
  - property `type` deleted
  - property `workingType` deleted
  - property `clientOrderId` deleted
  - property `timeInForce` deleted
  - property `symbol` deleted
  - property `updateTime` deleted
  - property `activatePrice` deleted
  - property `closePosition` deleted
  - property `reduceOnly` deleted
  - property `selfTradePreventionMode` deleted
  - property `executedQty` deleted
  - property `origType` deleted
  - property `goodTillDate` deleted
  - property `positionSide` deleted
  - property `stopPrice` deleted
  - property `price` deleted
  - property `avgPrice` deleted
  - property `priceProtect` deleted
  - property `priceMatch` deleted
  - property `time` deleted
  - property `side` deleted
  - `status`: type `string` → `integer`

#### WebSocket API

- Added parameter `newOrderRespType`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Modified response for `positionInformationV2()` (`v2/account.position` method):
  - `result`.items: property `unRealizedProfit` added
  - `result`.items: property `unrealizedProfit` deleted
  - `result`.items: item property `unRealizedProfit` added
  - `result`.items: item property `unrealizedProfit` deleted

## 22.0.1 - 2026-01-20

### Changed (1)

- Update `@binance/common` library to version `2.3.1`.

## 22.0.0 - 2026-01-13

### Changed (13)

- Update `@binance/common` library to version `2.2.0`.

#### REST API

- Added parameter `algoId`
  - affected methods:
    - `cancelAlgoOrder()` (`DELETE /fapi/v1/algoOrder`)
- Added parameter `clientAlgoId`
  - affected methods:
    - `cancelAlgoOrder()` (`DELETE /fapi/v1/algoOrder`)
- Deleted parameter `algoid`
  - affected methods:
    - `cancelAlgoOrder()` (`DELETE /fapi/v1/algoOrder`)
- Deleted parameter `clientalgoid`
  - affected methods:
    - `cancelAlgoOrder()` (`DELETE /fapi/v1/algoOrder`)
- Modified response for `symbolConfiguration()` (`GET /fapi/v1/symbolConfig`):
  - items.`isAutoAddMargin`: type `string` → `boolean`
  - items.`isAutoAddMargin`: type `string` → `boolean`

#### WebSocket API

- Added parameter `algoId`
  - affected methods:
    - `cancelAlgoOrder()` (`algoOrder.cancel` method)
- Added parameter `clientAlgoId`
  - affected methods:
    - `cancelAlgoOrder()` (`algoOrder.cancel` method)
- Deleted parameter `algoid`
  - affected methods:
    - `cancelAlgoOrder()` (`algoOrder.cancel` method)
- Deleted parameter `clientalgoid`
  - affected methods:
    - `cancelAlgoOrder()` (`algoOrder.cancel` method)
- Added parameter `activatePrice`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
- Deleted parameter `activationPrice`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)

#### WebSocket Streams

- Modified response for `aggregateTradeStreams()` (`<symbol>@aggTrade` stream):
  - property `nq` added

## 21.0.0 - 2025-12-19

### Changed (3)

- Update `@binance/common` library to version `2.1.1`.

#### REST API

- Added parameter `activatePrice`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
- Deleted parameter `activationPrice`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)

## 20.0.0 - 2025-12-16

### Added (3)

#### REST API

- `futuresTradfiPerpsContract()` (`POST /fapi/v1/stock/contract`)
- `tradingSchedule()` (`GET /fapi/v1/tradingSchedule`)

#### WebSocket Streams

- `tradingSessionStream()` (`tradingSession` stream)

### Changed (13)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

#### REST API

- Deleted parameter `activationPrice`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)

- Deleted parameter `callbackRate`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)

- Deleted parameter `closePosition`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)

- Deleted parameter `priceProtect`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)

- Deleted parameter `stopPrice`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)

- Deleted parameter `workingType`
  - affected methods:
    - `newOrder()` (`POST /fapi/v1/order`)

- Modified parameter `batchOrders`:
  - items.`activationPrice`: type `number` → `string`
  - items.`callbackRate`: type `number` → `string`
  - items.`goodTillDate`: type `integer` → `string`
  - items.`price`: type `number` → `string`
  - items.`quantity`: type `number` → `string`
  - items.`stopPrice`: type `number` → `string`
  - items.`activationPrice`: type `number` → `string`
  - items.`callbackRate`: type `number` → `string`
  - items.`goodTillDate`: type `integer` → `string`
  - items.`price`: type `number` → `string`
  - items.`quantity`: type `number` → `string`
  - items.`stopPrice`: type `number` → `string`
  - affected methods:
    - `placeMultipleOrders()` (`POST /fapi/v1/batchOrders`)

- Modified parameter `batchOrders`:
  - items.`orderId`: type `integer` → `string`
  - items.`price`: type `number` → `string`
  - items.`quantity`: type `number` → `string`
  - items.`recvWindow`: type `integer` → `string`
  - items.`orderId`: type `integer` → `string`
  - items.`price`: type `number` → `string`
  - items.`quantity`: type `number` → `string`
  - items.`recvWindow`: type `integer` → `string`
  - affected methods:
    - `modifyMultipleOrders()` (`PUT /fapi/v1/batchOrders`)

- Modified response for `placeMultipleOrders()` (`POST /fapi/v1/batchOrders`):
  - items: property `activatePrice` deleted
  - items: property `priceRate` deleted
  - items: item property `activatePrice` deleted
  - items: item property `priceRate` deleted

- Modified response for `newOrder()` (`POST /fapi/v1/order`):
  - property `priceRate` deleted
  - property `activatePrice` deleted

#### WebSocket API

- Modified response for `cancelAlgoOrder()` (`algoOrder.cancel` method):
  - `result`: property `code` added
  - `result`: property `msg` added
  - `result`: property `algoStatus` deleted
  - `result`: property `symbol` deleted
  - `result`: property `closePosition` deleted
  - `result`: property `positionSide` deleted
  - `result`: property `selfTradePreventionMode` deleted
  - `result`: property `priceMatch` deleted
  - `result`: property `goodTillDate` deleted
  - `result`: property `quantity` deleted
  - `result`: property `icebergQuantity` deleted
  - `result`: property `side` deleted
  - `result`: property `triggerPrice` deleted
  - `result`: property `workingType` deleted
  - `result`: property `reduceOnly` deleted
  - `result`: property `orderType` deleted
  - `result`: property `price` deleted
  - `result`: property `createTime` deleted
  - `result`: property `triggerTime` deleted
  - `result`: property `algoType` deleted
  - `result`: property `timeInForce` deleted
  - `result`: property `priceProtect` deleted
  - `result`: property `updateTime` deleted

## 19.0.1 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

## 19.0.0 - 2025-11-27

### Added (2)

#### REST API

- `rpiOrderBook()` (`GET /fapi/v1/rpiDepth`)

#### WebSocket Streams

- `rpiDiffBookDepthStreams()` (`<symbol>@rpiDepth@500ms` stream)

### Changed (2)

#### REST API

- Modified response for `userCommissionRate()` (`GET /dapi/v1/commissionRate`):
  - property `rpiCommissionRate` added

#### WebSocket Streams

- Modified `UserDataStreamEventsResponse` for `AlgoUpdate`:
  - `o`: property `rm` added

## 18.0.0 - 2025-11-20

### Added (1)

#### REST API

- `adlRisk()` (`GET /fapi/v1/symbolAdlRisk`)

## 17.0.0 - 2025-11-18

### Changed (7)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

#### REST API

- Modified parameter `batchOrders`:
  - items.`timeInForce`: enum added: `RPI`
  - items.`timeInForce`: enum added: `RPI`
  - affected methods:
    - `placeMultipleOrders()` (`POST /fapi/v1/batchOrders`)
- Modified parameter `timeInForce`:
  - enum added: `RPI`
  - affected methods:
    - `newAlgoOrder()` (`POST /fapi/v1/algoOrder`)
    - `newOrder()` (`POST /fapi/v1/order`)
    - `testOrder()` (`POST /fapi/v1/order/test`)
- Modified response for `oldTradesLookup()` (`GET /fapi/v1/historicalTrades`):
  - items: property `isRPITrade` added
  - items: item property `isRPITrade` added

- Modified response for `recentTradesList()` (`GET /fapi/v1/trades`):
  - items: property `isRPITrade` added
  - items: item property `isRPITrade` added

#### WebSocket API

- Modified parameter `timeInForce`:
  - enum added: `RPI`
  - affected methods:
    - `newAlgoOrder()` (`algoOrder.place` method)
    - `newOrder()` (`order.place` method)

## 16.0.0 - 2025-11-10

### Added (2)

#### WebSocket API

- `cancelAlgoOrder()` (`algoOrder.cancel` method)
- `newAlgoOrder()` (`algoOrder.place` method)

## 15.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 15.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 14.0.0 - 2025-10-27

### Changed (1)

#### REST API

- Marked `symbolPriceTicker` (`GET /fapi/v1/ticker/price`) as deprecated.

## 13.0.1 - 2025-10-21

### Changed (1)

- Update `@binance/common` library to version `1.2.6`.

## 13.0.0 - 2025-10-20

### Changed (1)

#### WebSocket Streams

- Modified User Data Streams response for `OrderTradeUpdateO`:
  - `er` added 

## 12.0.1 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 12.0.0 - 2025-09-05

### Changed (1)

#### REST API

- Modified response for `notionalAndLeverageBrackets()` (`GET /fapi/v1/leverageBracket`):

## 11.0.0 - 2025-08-26

### Changed (1)

#### REST API

- Modified response for `accountInformationV3()` method (`GET /fapi/v3/account`):
  - `assets`: item property `marginAvailable` deleted

## 10.0.3 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 10.0.2 - 2025-07-29

### Changed (1)

- Update `@binance/common` library to version `1.2.3`.

## 10.0.1 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 10.0.0 - 2025-07-08

### Changed (3)

- Update `@binance/common` library to version `1.2.0`.

#### REST API

- Modified response for `openInterestStatistics()` method (`GET /futures/data/openInterestHist`):
  - item property `CMCCirculatingSupply` added
- Fixed bug with duplicated `batchOrders` parameters

## 9.0.0 - 2025-06-30

### Added (1)

- Support User Data Streams.

### Changed (1)

- Update `@binance/common` library to version `1.1.3`.

## 8.0.0 - 2025-06-24

### Changed (1)

#### REST API

- Modified response for `exchangeInformation()` method (`GET /fapi/v1/exchangeInfo`):
  - `assets`.`autoAssetExchange`: type `integer` → `string`
  - `symbols`.`filters`.`multiplierDecimal`: type `integer` → `string`

## 7.0.2 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 7.0.1 - 2025-06-16

### Changed (2)

- Exposed `@types/ws` dependency.
- Update `@binance/common` library to version `1.1.1`.

## 7.0.0 - 2025-06-05

### Changed (2)

- Fix bug with enums exporting.
- Update `@binance/common` library to version `1.1.0`.

## 6.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

## 6.0.0 - 2025-06-03

### Removed (1)

#### REST API

- `historicalBlvtNavKlineCandlestick()` (`GET /fapi/v1/lvtKlines`)

## 5.0.0 - 2025-05-19

### Changed (6)

#### REST API

- Modified `continuousContractKlineCandlestickData()` (response type changed - it can be either a number or string)
- Modified `historicalBlvtNavKlineCandlestick()` (response type changed - it can be either a number or string)
- Modified `indexPriceKlineCandlestickData()` (response type changed - it can be either a number or string)
- Modified `klineCandlestickData()` (response type changed - it can be either a number or string)
- Modified `markPriceKlineCandlestickData()` (response type changed - it can be either a number or string)
- Modified `premiumIndexKlineData()` (response type changed - it can be either a number or string)

## 4.0.0 - 2025-05-14

### Changed

- Updated `@binance/common` library to version `1.0.4`.
- Updated response types.

## 3.0.0 - 2025-04-25

### Added

- `GET /fapi/v1/insuranceBalance`

## 2.0.0 - 2025-04-10

### Changed

- Update `@binance/common` library to version `1.0.2`.
- Update examples.

### Removed

- Remove unused error reponses.

## 1.0.1 - 2025-04-07

- Update `@binance/common` library to version `1.0.1`.

## 1.0.0 - 2025-03-24

- Initial release
