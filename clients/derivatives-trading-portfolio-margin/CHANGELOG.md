# Changelog

## 22.2.2 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 22.2.1 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 22.2.0 - 2026-11-30

### Added (6)

#### REST API

- `cancelAllCmAlgoOpenOrders()` (`DELETE /papi/v1/cm/algo/allOpenOrders`)
- `cancelCmAlgoOrder()` (`DELETE /papi/v1/cm/algo/order`)
- `newCmAlgoOrder()` (`POST /papi/v1/cm/algo/order`)
- `queryAllCurrentCmOpenAlgoOrders()` (`GET /papi/v1/cm/algo/openAlgoOrders`)
- `queryCmAlgoOrderHistory()` (`GET /papi/v1/cm/algo/allAlgoOrders`)
- `queryCurrentCmOpenAlgoOrder()` (`GET /papi/v1/cm/algo/algoOrder`)

### Changed (7)

- Update `@binance/common` library to version `2.5.6`.

#### REST API

- Added response schema `queryAllCurrentCmOpenAlgoOrdersResponse`
- Added response schema `queryCurrentCmOpenAlgoOrderResponse`
- Added response schema `queryCmAlgoOrderHistoryResponse`
- Added response schema `cancelAllCmAlgoOpenOrdersResponse`
- Added response schema `newCmAlgoOrderResponse`
- Added response schema `cancelCmAlgoOrderResponse`

## 22.1.0 - 2026-11-24

### Added (6)

#### REST API

- `getCmFuturesOrderDownloadLinkById()` (`GET /papi/v1/cm/order/asyn/id`)
- `getCmFuturesTradeDownloadLinkById()` (`GET /papi/v1/cm/trade/asyn/id`)
- `getCmFuturesTransactionDownloadLinkById()` (`GET /papi/v1/cm/income/asyn/id`)
- `getDownloadIdForCmFuturesOrderHistory()` (`GET /papi/v1/cm/order/asyn`)
- `getDownloadIdForCmFuturesTradeHistory()` (`GET /papi/v1/cm/trade/asyn`)
- `getDownloadIdForCmFuturesTransactionHistory()` (`GET /papi/v1/cm/income/asyn`)

### Changed (6)

#### REST API

- Added response schema `getDownloadIdForCmFuturesTradeHistoryResponse`
- Added response schema `getDownloadIdForCmFuturesTransactionHistoryResponse`
- Added response schema `getDownloadIdForCmFuturesOrderHistoryResponse`
- Added response schema `getCmFuturesOrderDownloadLinkByIdResponse`
- Added response schema `getCmFuturesTradeDownloadLinkByIdResponse`
- Added response schema `getCmFuturesTransactionDownloadLinkByIdResponse`

## 22.0.4 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 22.0.3 - 2026-11-18

### Changed (2)

#### WebSocket Streams

- Added response field `o`
  - affected events:
    - `UserDataStreamEventsResponse`
    - `openOrderLoss`
- Removed response field `O`
  - affected events:
    - `UserDataStreamEventsResponse`
    - `openOrderLoss`

## 22.0.2 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 22.0.1 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 22.0.0 - 2026-10-22

### Changed (1)

#### REST API

- Deleted parameter `page`
  - affected methods:
    - `getCmIncomeHistory()` (`GET /papi/v1/cm/income`)
    - `getUmIncomeHistory()` (`GET /papi/v1/um/income`)

## 21.1.1 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 21.1.0 - 2026-10-15

### Changed (4)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

#### REST API

- Added parameter `amount`
  - affected methods:
    - `fundCollectionByAsset()` (`POST /papi/v1/asset-collection`)
- Added parameter `futureType`
  - affected methods:
    - `fundCollectionByAsset()` (`POST /papi/v1/asset-collection`)

## 21.0.1 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 21.0.0 - 2026-10-01

### Changed (3)

#### REST API

- Modified parameter `selfTradePreventionMode`:
  - enum removed: `NONE`
  - affected methods:
    - `newUmOrder()` (`POST /papi/v1/um/order`)
#### WebSocket Streams

- Modified response schema `UserDataStreamEventsResponse`:
  - oneOf modified

## 20.0.0 - 2026-09-28

### Changed (4)

#### REST API

- Modified parameter `incomeType`:
  - enum removed: `AUTO_EXCHANGE`
  - affected methods:
    - `getUmIncomeHistory()` (`GET /papi/v1/um/income`)
- Modified response for `accountBalance()` (`GET /papi/v1/balance`):
  - oneOf modified

- Modified response schema `accountBalanceResponse`:
  - oneOf modified

## 19.0.0 - 2026-09-14

### Changed (7)

#### REST API

- Removed response schema `queryAllUmConditionalOrdersResponse`
- Removed response schema `cancelUmConditionalOrderResponse`
- Removed response schema `queryCurrentUmOpenConditionalOrderResponse`
- Removed response schema `newUmConditionalOrderResponse`
- Removed response schema `queryUmConditionalOrderHistoryResponse`
- Removed response schema `cancelAllUmOpenConditionalOrdersResponse`
- Removed response schema `queryAllCurrentUmOpenConditionalOrdersResponse`

### Removed (7)

#### REST API

- `cancelAllUmOpenConditionalOrders()` (`DELETE /papi/v1/um/conditional/allOpenOrders`)
- `cancelUmConditionalOrder()` (`DELETE /papi/v1/um/conditional/order`)
- `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
- `queryAllCurrentUmOpenConditionalOrders()` (`GET /papi/v1/um/conditional/openOrders`)
- `queryAllUmConditionalOrders()` (`GET /papi/v1/um/conditional/allOrders`)
- `queryCurrentUmOpenConditionalOrder()` (`GET /papi/v1/um/conditional/openOrder`)
- `queryUmConditionalOrderHistory()` (`GET /papi/v1/um/conditional/orderHistory`)

## 18.1.2 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 18.1.1 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 18.1.0 - 2026-08-25

### Changed (6)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

#### REST API

- Added parameter `closePosition`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified parameter `quantity`:
  - required: `true` → `false`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified response for `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`):
  - property `closePosition` added

- Added response field `closePosition`
  - affected events:
    - `newUmAlgoOrderResponse`

## 18.0.2 - 2026-08-24

### Changed (7)

#### REST API

- Marked `cancelAllUmOpenConditionalOrders()` (`DELETE /papi/v1/um/conditional/allOpenOrders`) as deprecated.
- Marked `cancelUmConditionalOrder()` (`DELETE /papi/v1/um/conditional/order`) as deprecated.
- Marked `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`) as deprecated.
- Marked `queryAllCurrentUmOpenConditionalOrders()` (`GET /papi/v1/um/conditional/openOrders`) as deprecated.
- Marked `queryAllUmConditionalOrders()` (`GET /papi/v1/um/conditional/allOrders`) as deprecated.
- Marked `queryCurrentUmOpenConditionalOrder()` (`GET /papi/v1/um/conditional/openOrder`) as deprecated.
- Marked `queryUmConditionalOrderHistory()` (`GET /papi/v1/um/conditional/orderHistory`) as deprecated.

## 18.0.1 - 2026-08-07

### Changed (2)

#### WebSocket Streams

- Modified response field `a`:
  - property `S` added
  - affected events:
    - `UserDataStreamEventsResponse`
    - `accountUpdate`
- Modified response field `ao`:
  - property `ia` added
  - affected events:
    - `UserDataStreamEventsResponse`
    - `algoOrderUpdate`

## 18.0.0 - 2026-08-03

### Changed (2)

#### REST API

- Modified response for `modifyCmOrder()` (`PUT /papi/v1/cm/order`):
  - property `avgPrice` deleted
  - property `cumBase` deleted

- Modified response for `modifyUmOrder()` (`PUT /papi/v1/um/order`):
  - property `cumQuote` deleted
  - property `avgPrice` deleted

## 17.0.0 - 2026-07-22

### Changed (5)

#### REST API

- Added parameter `modifyId`
  - affected methods:
    - `modifyCmOrder()` (`PUT /papi/v1/cm/order`)
    - `modifyUmOrder()` (`PUT /papi/v1/um/order`)
- Modified response for `modifyCmOrder()` (`PUT /papi/v1/cm/order`):
  - property `modifyId` added

- Modified response for `queryCmModifyOrderHistory()` (`GET /papi/v1/cm/orderAmendment`):
  - items.`amendment`: property `modifyId` added
  - items.`amendment`: property `modifyId` added

- Modified response for `modifyUmOrder()` (`PUT /papi/v1/um/order`):
  - property `modifyId` added

- Modified response for `queryUmModifyOrderHistory()` (`GET /papi/v1/um/orderAmendment`):
  - items.`amendment`: property `modifyId` added
  - items.`amendment`: property `modifyId` added

## 16.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 16.0.0 - 2026-07-15

### Changed (4)

#### REST API

- Modified response for `cancelCmOrder()` (`DELETE /papi/v1/cm/order`):
  - property `cumBase` deleted
  - property `avgPrice` deleted

- Modified response for `newCmOrder()` (`POST /papi/v1/cm/order`):
  - property `cumBase` deleted
  - property `avgPrice` deleted

- Modified response for `cancelUmOrder()` (`DELETE /papi/v1/um/order`):
  - property `cumQuote` deleted
  - property `avgPrice` deleted

- Modified response for `newUmOrder()` (`POST /papi/v1/um/order`):
  - property `avgPrice` deleted
  - property `cumQuote` deleted

## 15.0.0 - 2026-07-13

### Changed (30)

#### REST API

- Modified parameter `algoType`:
  - enum added: `CONDITIONAL`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified parameter `archived`:
  - enum added: `true`, `false`
  - affected methods:
    - `getMarginBorrowLoanInterestHistory()` (`GET /papi/v1/margin/marginInterestHistory`)
    - `queryMarginLoanRecord()` (`GET /papi/v1/margin/marginLoan`)
    - `queryMarginRepayRecord()` (`GET /papi/v1/margin/repayLoan`)
- Modified parameter `autoRepay`:
  - enum added: `true`, `false`
  - affected methods:
    - `changeAutoRepayFuturesStatus()` (`POST /papi/v1/repay-futures-switch`)
- Modified parameter `autoRepayAtCancel`:
  - enum added: `true`, `false`
  - affected methods:
    - `newMarginOrder()` (`POST /papi/v1/margin/order`)
- Modified parameter `dualSidePosition`:
  - enum added: `true`, `false`
  - affected methods:
    - `changeCmPositionMode()` (`POST /papi/v1/cm/positionSide/dual`)
    - `changeUmPositionMode()` (`POST /papi/v1/um/positionSide/dual`)
- Modified parameter `feeBurn`:
  - enum added: `true`, `false`
  - affected methods:
    - `toggleBnbBurnOnUmFuturesTrade()` (`POST /papi/v1/um/feeBurn`)
- Modified parameter `incomeType`:
  - enum added: `TRANSFER`, `WELCOME_BONUS`, `FUNDING_FEE`, `REALIZED_PNL`, `COMMISSION`, `INSURANCE_CLEAR`, `DELIVERED_SETTELMENT`
  - affected methods:
    - `getCmIncomeHistory()` (`GET /papi/v1/cm/income`)
- Modified parameter `incomeType`:
  - enum added: `TRANSFER`, `WELCOME_BONUS`, `REALIZED_PNL`, `FUNDING_FEE`, `COMMISSION`, `INSURANCE_CLEAR`, `REFERRAL_KICKBACK`, `COMMISSION_REBATE`, `API_REBATE`, `CONTEST_REWARD`, `CROSS_COLLATERAL_TRANSFER`, `OPTIONS_PREMIUM_FEE`, `OPTIONS_SETTLE_PROFIT`, `INTERNAL_TRANSFER`, `AUTO_EXCHANGE`, `DELIVERED_SETTELMENT`, `COIN_SWAP_DEPOSIT`, `COIN_SWAP_WITHDRAW`, `POSITION_LIMIT_INCREASE_FEE`
  - affected methods:
    - `getUmIncomeHistory()` (`GET /papi/v1/um/income`)
- Modified parameter `newOrderRespType`:
  - enum added: `FULL`
  - affected methods:
    - `newMarginOrder()` (`POST /papi/v1/margin/order`)
- Modified parameter `priceMatch`:
  - enum removed: `NONE`
  - affected methods:
    - `newCmOrder()` (`POST /papi/v1/cm/order`)
    - `modifyCmOrder()` (`PUT /papi/v1/cm/order`)
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
    - `newUmOrder()` (`POST /papi/v1/um/order`)
    - `modifyUmOrder()` (`PUT /papi/v1/um/order`)
- Modified parameter `priceMatch`:
  - enum removed: `NONE`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified parameter `priceProtect`:
  - enum added: `true`, `false`
  - affected methods:
    - `newCmConditionalOrder()` (`POST /papi/v1/cm/conditional/order`)
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
- Modified parameter `reduceOnly`:
  - enum added: `true`, `false`
  - affected methods:
    - `newCmOrder()` (`POST /papi/v1/cm/order`)
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
    - `newUmOrder()` (`POST /papi/v1/um/order`)
- Modified parameter `sideEffectType`:
  - enum added: `AUTO_BORROW_REPAY`
  - affected methods:
    - `newMarginOrder()` (`POST /papi/v1/margin/order`)
- Modified parameter `strategyType`:
  - enum removed: `LIMIT_MAKER`
  - affected methods:
    - `newCmConditionalOrder()` (`POST /papi/v1/cm/conditional/order`)
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
- Modified parameter `symbol`:
  - required: `true` → `false`
  - affected methods:
    - `queryAllCmOrders()` (`GET /papi/v1/cm/allOrders`)
- Modified parameter `timeInForce`:
  - enum removed: `GTX`
  - affected methods:
    - `newMarginOrder()` (`POST /papi/v1/margin/order`)
- Modified parameter `timeInForce`:
  - enum added: `GTD`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified parameter `timeInForce`:
  - enum added: `GTD`
  - affected methods:
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
    - `newUmOrder()` (`POST /papi/v1/um/order`)
- Modified parameter `transferSide`:
  - enum added: `TO_UM`, `FROM_UM`
  - affected methods:
    - `bnbTransfer()` (`POST /papi/v1/bnb-transfer`)
- Modified parameter `type`:
  - enum added: `STOP_LOSS`, `STOP_LOSS_LIMIT`, `TAKE_PROFIT`, `TAKE_PROFIT_LIMIT`, `LIMIT_MAKER`
  - affected methods:
    - `newMarginOrder()` (`POST /papi/v1/margin/order`)
- Modified parameter `type`:
  - enum removed: `LIMIT`, `MARKET`
  - enum added: `STOP`, `TAKE_PROFIT`, `STOP_MARKET`, `TAKE_PROFIT_MARKET`, `TRAILING_STOP_MARKET`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified parameter `workingType`:
  - enum added: `CONTRACT_PRICE`
  - affected methods:
    - `newCmConditionalOrder()` (`POST /papi/v1/cm/conditional/order`)
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)
- Modified parameter `workingType`:
  - enum added: `CONTRACT_PRICE`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified response for `accountBalance()` (`GET /papi/v1/balance`):
  - oneOf modified

- Modified response for `queryCurrentUmOpenAlgoOrder()` (`GET /papi/v1/um/algo/algoOrder`):
  - property `tpPrice` deleted
  - property `slTriggerPrice` deleted
  - property `icebergQuantity` deleted
  - property `slPrice` deleted
  - property `tpTriggerPrice` deleted
  - property `tpOrderType` deleted

- Modified response for `queryUmAlgoOrderHistory()` (`GET /papi/v1/um/algo/allAlgoOrders`):
  - items: property `tpTriggerPrice` deleted
  - items: property `slTriggerPrice` deleted
  - items: property `icebergQuantity` deleted
  - items: property `tpOrderType` deleted
  - items: property `slPrice` deleted
  - items: property `tpPrice` deleted
  - items: item property `tpTriggerPrice` deleted
  - items: item property `slTriggerPrice` deleted
  - items: item property `icebergQuantity` deleted
  - items: item property `tpOrderType` deleted
  - items: item property `slPrice` deleted
  - items: item property `tpPrice` deleted

- Modified response for `queryAllCurrentUmOpenAlgoOrders()` (`GET /papi/v1/um/algo/openAlgoOrders`):
  - items: property `actualOrderId` deleted
  - items: property `tpTriggerPrice` deleted
  - items: property `slTriggerPrice` deleted
  - items: property `tpOrderType` deleted
  - items: property `actualPrice` deleted
  - items: property `icebergQuantity` deleted
  - items: property `tpPrice` deleted
  - items: property `slPrice` deleted
  - items: item property `actualOrderId` deleted
  - items: item property `tpTriggerPrice` deleted
  - items: item property `slTriggerPrice` deleted
  - items: item property `tpOrderType` deleted
  - items: item property `actualPrice` deleted
  - items: item property `icebergQuantity` deleted
  - items: item property `tpPrice` deleted
  - items: item property `slPrice` deleted

- Modified response for `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`):
  - property `icebergQuantity` deleted

- Modified response for `getUmIncomeHistory()` (`GET /papi/v1/um/income`):
  - items.`tranId`: type `integer` → `string`
  - items.`tranId`: type `integer` → `string`

## 14.0.5 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 14.0.4 - 2026-06-03

### Changed (1)

- Remove `DERIVATIVES_TRADING_PORTFOLIO_MARGIN_REST_API_TESTNET_URL` and `DERIVATIVES_TRADING_PORTFOLIO_MARGIN_WS_STREAMS_TESTNET_URL` variables since testnet endpoints are not available.

## 14.0.3 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 14.0.2 - 2026-05-21

### Changed (2)

- Update `@binance/common` library to version `2.3.14`.
- Resolve security vulnerabilities on `ws`.

## 14.0.1 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 14.0.0 - 2026-05-05

### Changed (4)

#### REST API

- Deleted parameter `closePosition`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified parameter `quantity`:
  - required: `false` → `true`
  - affected methods:
    - `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- Modified response for `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`):
  - property `closePosition` deleted
- Modified response for `cancelUmAlgoOrder()` (`DELETE /papi/v1/um/algo/order`):
  - property `complete` added
  - property `algoId` deleted
  - property `clientAlgoId` deleted
  - property `code` deleted
  - property `msg` deleted

## 13.0.0 - 2026-04-20

### Added (7)

#### REST API

- `cancelAllUmAlgoOpenOrders()` (`DELETE /papi/v1/um/algo/allOpenOrders`)
- `cancelUmAlgoOrder()` (`DELETE /papi/v1/um/algo/order`)
- `newUmAlgoOrder()` (`POST /papi/v1/um/algo/order`)
- `queryAllCurrentUmOpenAlgoOrders()` (`GET /papi/v1/um/algo/openAlgoOrders`)
- `queryCurrentUmOpenAlgoOrder()` (`GET /papi/v1/um/algo/algoOrder`)
- `queryUmAlgoOrderHistory()` (`GET /papi/v1/um/algo/allAlgoOrders`)

#### WebSocket Streams

- Added `AlgoUpdate` on `UserDataStreamEventsResponse` list.

### Changed (7)

#### REST API

- Marked `cancelAllUmOpenConditionalOrders()` (`DELETE /papi/v1/um/conditional/allOpenOrders`) as deprecated.
- Marked `cancelUmConditionalOrder()` (`DELETE /papi/v1/um/conditional/order`) as deprecated.
- Marked `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`) as deprecated.
- Marked `queryAllCurrentUmOpenConditionalOrders()` (`GET /papi/v1/um/conditional/openOrders`) as deprecated.
- Marked `queryAllUmConditionalOrders()` (`GET /papi/v1/um/conditional/allOrders`) as deprecated.
- Marked `queryCurrentUmOpenConditionalOrder()` (`GET /papi/v1/um/conditional/openOrder`) as deprecated.
- Marked `queryUmConditionalOrderHistory()` (`GET /papi/v1/um/conditional/orderHistory`) as deprecated.

## 12.0.0 - 2026-04-15

### Added (1)

#### REST API

- `futuresTradfiPerpsContract()` (`POST /papi/v1/um/stock/contract`)

### Changed (3)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

#### REST API

- Modified response for `getUmIncomeHistory()` (`GET /papi/v1/um/income`):
  - items.`tranId`: type `string` → `integer`
  - items.`tranId`: type `string` → `integer`

## 11.0.9 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 11.0.8 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 11.0.7 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 11.0.6 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 11.0.5 - 2026-03-19

### Changed (2)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

## 11.0.4 - 2026-03-13

### Changed (1)

- Update `@binance/common` library to version `2.3.5`.

## 11.0.3 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 11.0.2 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 11.0.1 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 11.0.0 - 2026-02-02

### Changed (1)

#### REST API

- Modified parameter `strategyType`:
  - enum added: `LIMIT_MAKER`
  - affected methods:
    - `newCmConditionalOrder()` (`POST /papi/v1/cm/conditional/order`)
    - `newUmConditionalOrder()` (`POST /papi/v1/um/conditional/order`)

## 10.0.0 - 2026-01-20

### Changed (2)

- Update `@binance/common` library to version `2.3.1`.

#### REST API

- Modified response for `queryCurrentCmOpenOrder()` (`GET /papi/v1/cm/openOrder`):
  - type `object` → `array`
  - property `updateTime` deleted
  - property `origType` deleted
  - property `status` deleted
  - property `executedQty` deleted
  - property `positionSide` deleted
  - property `timeInForce` deleted
  - property `cumBase` deleted
  - property `orderId` deleted
  - property `type` deleted
  - property `origQty` deleted
  - property `reduceOnly` deleted
  - property `symbol` deleted
  - property `time` deleted
  - property `avgPrice` deleted
  - property `price` deleted
  - property `clientOrderId` deleted
  - property `pair` deleted
  - property `side` deleted

## 9.0.2 - 2026-01-13

### Changed (1)

- Update `@binance/common` library to version `2.2.0`.

## 9.0.1 - 2025-12-19

### Changed (1)

- Update `@binance/common` library to version `2.1.1`.

## 9.0.0 - 2025-12-16

### Changed (3)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

#### REST API

- Modified response for `umPositionAdlQuantileEstimation()` (`GET /papi/v1/um/adlQuantile`):
  - items.`adlQuantile`: property `HEDGE` deleted

## 8.0.1 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

## 8.0.0 - 2025-11-18

### Changed (3)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

#### WebSocket Streams

- Modified response for `userData()` method:
  - removed `M` from `Executionreport`

## 7.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 7.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 6.0.1 - 2025-10-21

### Changed (1)

- Update `@binance/common` library to version `1.2.6`.

## 6.0.0 - 2025-09-17

### Changed (2)

#### REST API

- Modified response for `marginMaxBorrow()` (`GET /papi/v1/margin/maxBorrowable`):
  - `amount`: type `number` → `string`
  - `borrowLimit`: type `integer` → `string`

- Modified response for `newMarginOrder()` (`POST /papi/v1/margin/order`):
  - `marginBuyBorrowAmount`: type `integer` → `string`

## 5.0.5 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 5.0.4 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 5.0.3 - 2025-07-29

### Changed (1)

- Update `@binance/common` library to version `1.2.3`.

## 5.0.2 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 5.0.1 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 5.0.0 - 2025-06-30

### Added (1)

- Support User Data Streams.

### Changed (1)

- Update `@binance/common` library to version `1.1.3`.

## 4.0.2 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 4.0.1 - 2025-06-16

### Changed (2)

- Exposed `@types/ws` dependency.
- Update `@binance/common` library to version `1.1.1`.

## 4.0.0 - 2025-06-05

### Changed (2)

- Fix bug with enums exporting.
- Update `@binance/common` library to version `1.1.0`.

## 3.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

## 3.0.0 - 2025-05-14

### Changed

- Updated response types.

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
