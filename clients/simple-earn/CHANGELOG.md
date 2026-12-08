# Changelog

## 16.0.13 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 16.0.12 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 16.0.11 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 16.0.10 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 16.0.9 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 16.0.8 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 16.0.7 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 16.0.6 - 2026-10-15

### Changed (2)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

## 16.0.5 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 16.0.4 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 16.0.3 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 16.0.2 - 2026-08-25

### Changed (2)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

## 16.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 16.0.0 - 2026-07-13

### Changed (11)

- Added parameter `lang`
  - affected methods:
    - `getYieldArenaActivities()` (`GET /sapi/v1/earn/arena/activities`)
- Modified parameter `aprPeriod`:
  - enum added: `DAY`, `YEAR`
  - affected methods:
    - `getRateHistory()` (`GET /sapi/v1/simple-earn/flexible/history/rateHistory`)
- Modified parameter `asset`:
  - enum added: `USDC`, `USDT`
  - affected methods:
    - `getBfusdSubscriptionHistory()` (`GET /sapi/v1/bfusd/history/subscriptionHistory`)
    - `getRwusdSubscriptionHistory()` (`GET /sapi/v1/rwusd/history/subscriptionHistory`)
- Modified parameter `asset`:
  - enum added: `USDT`, `USDC`
  - affected methods:
    - `subscribeRwusd()` (`POST /sapi/v1/rwusd/subscribe`)
- Modified parameter `destAccount`:
  - enum added: `SPOT`, `FUND`
  - affected methods:
    - `redeemFlexibleProduct()` (`POST /sapi/v1/simple-earn/flexible/redeem`)
- Modified parameter `positionId`:
  - type `integer` → `string`
  - affected methods:
    - `getLockedRedemptionRecord()` (`GET /sapi/v1/simple-earn/locked/history/redemptionRecord`)
    - `getLockedRewardsHistory()` (`GET /sapi/v1/simple-earn/locked/history/rewardsRecord`)
    - `getLockedProductPosition()` (`GET /sapi/v1/simple-earn/locked/position`)
- Modified parameter `redeemTo`:
  - enum added: `SPOT`, `FLEXIBLE`
  - affected methods:
    - `setLockedProductRedeemOption()` (`POST /sapi/v1/simple-earn/locked/setRedeemOption`)
- Modified parameter `redeemTo`:
  - enum added: `SPOT`, `FLEXIBLE`
  - affected methods:
    - `subscribeLockedProduct()` (`POST /sapi/v1/simple-earn/locked/subscribe`)
- Modified parameter `sourceAccount`:
  - enum added: `SPOT`, `FUND`, `ALL`
  - affected methods:
    - `subscribeFlexibleProduct()` (`POST /sapi/v1/simple-earn/flexible/subscribe`)
    - `subscribeLockedProduct()` (`POST /sapi/v1/simple-earn/locked/subscribe`)
- Modified parameter `type`:
  - enum added: `FAST`, `STANDARD`
  - affected methods:
    - `redeemBfusd()` (`POST /sapi/v1/bfusd/redeem`)
    - `redeemRwusd()` (`POST /sapi/v1/rwusd/redeem`)
- Modified parameter `type`:
  - required: `true` → `false`
  - enum added: `BONUS`, `REALTIME`, `REWARDS`, `ALL`
  - affected methods:
    - `getFlexibleRewardsHistory()` (`GET /sapi/v1/simple-earn/flexible/history/rewardsRecord`)

## 15.0.1 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 15.0.0 - 2026-06-02

### Added (1)

- `getYieldArenaActivities()` (`GET /sapi/v1/earn/arena/activities`)

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 14.0.1 - 2026-05-21

### Changed (1)

- Update `@binance/common` library to version `2.3.14`.

## 14.0.0 - 2026-05-20

### Changed (3)

- Modified response for `getLockedRedemptionRecord()` (`GET /sapi/v1/simple-earn/locked/history/redemptionRecord`):
  - `rows`.items.`deliverDate`: type `string` → `integer`
  - `rows`.items.`deliverDate`: type `string` → `integer`

- Modified response for `getLockedProductPosition()` (`GET /sapi/v1/simple-earn/locked/position`):
  - `rows`.items.`deliverDate`: type `string` → `integer`
  - `rows`.items.`nextPayDate`: type `string` → `integer`
  - `rows`.items.`partialAmtDeliverDate`: type `string` → `integer`
  - `rows`.items.`purchaseTime`: type `string` → `integer`
  - `rows`.items.`rewardsEndDate`: type `string` → `integer`
  - `rows`.items.`deliverDate`: type `string` → `integer`
  - `rows`.items.`nextPayDate`: type `string` → `integer`
  - `rows`.items.`partialAmtDeliverDate`: type `string` → `integer`
  - `rows`.items.`purchaseTime`: type `string` → `integer`
  - `rows`.items.`rewardsEndDate`: type `string` → `integer`

- Modified response for `getLockedSubscriptionPreview()` (`GET /sapi/v1/simple-earn/locked/subscriptionPreview`):
  - items.`deliverDate`: type `string` → `integer`
  - items.`nextPayDate`: type `string` → `integer`
  - items.`nextSubscriptionDate`: type `string` → `integer`
  - items.`rewardsEndDate`: type `string` → `integer`
  - items.`valueDate`: type `string` → `integer`
  - items.`deliverDate`: type `string` → `integer`
  - items.`nextPayDate`: type `string` → `integer`
  - items.`nextSubscriptionDate`: type `string` → `integer`
  - items.`rewardsEndDate`: type `string` → `integer`
  - items.`valueDate`: type `string` → `integer`

## 13.0.7 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 13.0.6 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 13.0.5 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 13.0.4 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 13.0.3 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 13.0.2 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 13.0.1 - 2026-03-19

### Changed (2)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

## 13.0.0 - 2026-03-13

### Changed (2)

- Update `@binance/common` library to version `2.3.5`.
- Modified response for `getBfusdQuotaDetails()` (`GET /sapi/v1/bfusd/quota`):
  - property `subscriptionQuota` added

## 12.0.3 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 12.0.2 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 12.0.1 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 12.0.0 - 2026-01-20

### Changed (2)

- Update `@binance/common` library to version `2.3.1`.

- Modified response for `getBfusdQuotaDetails()` (`GET /sapi/v1/bfusd/quota`):
  - property `subscribeEnable` deleted
  - property `redeemEnable` deleted

## 11.1.2 - 2026-01-13

### Changed (1)

- Update `@binance/common` library to version `2.2.0`.

## 11.1.1 - 2025-12-19

### Changed (1)

- Update `@binance/common` library to version `2.1.1`.

## 11.1.0 - 2025-12-16

### Changed (2)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

## 11.0.1 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

## 11.0.0 - 2025-11-27

### Changed (2)

- Modified response for `getBfusdAccount()` (`GET /sapi/v1/bfusd/account`):
  - property `usdtProfit` added
  - property `bfusdProfit` added
  - property `totalProfit` removed

- Modified response for `getBfusdRewardsHistory()` (`GET /sapi/v1/bfusd/history/rewardsHistory`):
  - `rows`.items: property `rewardAsset` added

## 10.0.2 - 2025-11-18

### Changed (2)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

## 10.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 10.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 9.0.0 - 2025-10-30

### Added (8)

- `getBfusdAccount()` (`GET /sapi/v1/bfusd/account`)
- `getBfusdQuotaDetails()` (`GET /sapi/v1/bfusd/quota`)
- `getBfusdRateHistory()` (`GET /sapi/v1/bfusd/history/rateHistory`)
- `getBfusdRedemptionHistory()` (`GET /sapi/v1/bfusd/history/redemptionHistory`)
- `getBfusdRewardsHistory()` (`GET /sapi/v1/bfusd/history/rewardsHistory`)
- `getBfusdSubscriptionHistory()` (`GET /sapi/v1/bfusd/history/subscriptionHistory`)
- `redeemBfusd()` (`POST /sapi/v1/bfusd/redeem`)
- `subscribeBfusd()` (`POST /sapi/v1/bfusd/subscribe`)

## 8.0.1 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 8.0.0 - 2025-09-05

### Added (8)

- `getRwusdAccount()` (`GET /sapi/v1/rwusd/account`)
- `getRwusdQuotaDetails()` (`GET /sapi/v1/rwusd/quota`)
- `getRwusdRateHistory()` (`GET /sapi/v1/rwusd/history/rateHistory`)
- `getRwusdRedemptionHistory()` (`GET /sapi/v1/rwusd/history/redemptionHistory`)
- `getRwusdRewardsHistory()` (`GET /sapi/v1/rwusd/history/rewardsHistory`)
- `getRwusdSubscriptionHistory()` (`GET /sapi/v1/rwusd/history/subscriptionHistory`)
- `redeemRwusd()` (`POST /sapi/v1/rwusd/redeem`)
- `subscribeRwusd()` (`POST /sapi/v1/rwusd/subscribe`)

## 7.0.0 - 2025-08-29

### Changed (1)

- Modified response for `getSimpleEarnLockedProductList()` (`GET /sapi/v1/simple-earn/locked/list`):
  - `rows`.`detail`.`boostEndTime`: type `string` → `integer`

## 6.0.0 - 2025-08-19

### Changed (2)

- Modified response for `getSimpleEarnFlexibleProductList()` method (`GET /sapi/v1/simple-earn/flexible/list`):
  - `rows`.`subscriptionStartTime`: type `string` → `integer`

- Modified response for `getSimpleEarnLockedProductList()` method (`GET /sapi/v1/simple-earn/locked/list`):
  - `rows`.`detail`.`subscriptionStartTime`: type `string` → `integer`

## 5.0.7 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 5.0.6 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 5.0.5 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 5.0.4 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 5.0.3 - 2025-06-16

### Changed (1)

- Update `@binance/common` library to version `1.1.1`.

## 5.0.2 - 2025-06-05

### Changed (1)

- Update `@binance/common` library to version `1.1.0`.

## 5.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

## 5.0.0 - 2025-06-03

### Changed (1)

- Added parameter `recvWindow`
  - affected methods:
    - `getFlexibleRedemptionRecord()` (`GET /sapi/v1/simple-earn/flexible/history/redemptionRecord`)

## 4.0.0 - 2025-05-28

### Changed (1)

- Marked as signed the following endpoints:
  - `GET /sapi/v1/simple-earn/locked/position`

## 3.0.0 - 2025-04-15

### Changed

- Added `current`, `size` and `recvWindow` parameters to `/sapi/v1/simple-earn/flexible/history/rewardsRecord`.

## 2.0.0 - 2025-04-10

### Changed

- Update `@binance/common` library to version `1.0.2`.
- Update examples.

### Removed

- Remove unused error reponses.

## 1.0.1 - 2025-04-07

- Update `@binance/common` library to version `1.0.1`.
- Remove unsupported Testnet URL.

## 1.0.0 - 2025-03-24

- Initial release
