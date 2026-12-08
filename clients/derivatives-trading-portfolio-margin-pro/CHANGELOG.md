# Changelog

## 16.1.4 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 16.1.3 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 16.1.2 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 16.1.1 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 16.1.0 - 2026-11-18

### Added (1)

#### REST API

- `getPortfolioMarginTieredCollateralRates()` (`GET /sapi/v2/portfolio/retail/collateralRate`)

### Changed (1)

#### REST API

- Added response schema `getPortfolioMarginTieredCollateralRatesResponse`

## 16.0.2 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 16.0.1 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 16.0.0 - 2026-10-22

### Changed (1)

#### REST API

- Deleted parameter `from`
  - affected methods:
    - `portfolioMarginProBankruptcyLoanRepay()` (`POST /sapi/v1/portfolio/repay`)
    - `repayFuturesNegativeBalance()` (`POST /sapi/v1/portfolio/repay-futures-negative-balance`)

## 15.1.1 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 15.1.0 - 2026-10-15

### Changed (6)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

#### REST API

- Added parameter `amount`
  - affected methods:
    - `fundCollectionByAsset()` (`POST /sapi/v1/portfolio/asset-collection`)
- Added parameter `futureType`
  - affected methods:
    - `fundCollectionByAsset()` (`POST /sapi/v1/portfolio/asset-collection`)

#### WebSocket Streams

- Modified response schema `UserDataStreamEventsResponse`:
  - oneOf modified

## 15.0.5 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 15.0.4 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 15.0.3 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 15.0.2 - 2026-08-25

### Changed (2)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

## 15.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 15.0.0 - 2026-07-13

### Changed (6)

#### REST API

- Modified parameter `asset`:
  - enum added: `LDUSDT`, `RWUSD`
  - affected methods:
    - `transferLdusdtRwusdForPortfolioMargin()` (`POST /sapi/v1/portfolio/earn-asset-transfer`)
- Modified parameter `autoRepay`:
  - enum added: `true`, `false`
  - affected methods:
    - `changeAutoRepayFuturesStatus()` (`POST /sapi/v1/portfolio/repay-futures-switch`)
- Modified parameter `deltaEnabled`:
  - enum added: `true`, `false`
  - affected methods:
    - `switchDeltaMode()` (`POST /sapi/v1/portfolio/delta-mode`)
- Modified parameter `from`:
  - enum added: `SPOT`, `MARGIN`
  - affected methods:
    - `portfolioMarginProBankruptcyLoanRepay()` (`POST /sapi/v1/portfolio/repay`)
    - `repayFuturesNegativeBalance()` (`POST /sapi/v1/portfolio/repay-futures-negative-balance`)
- Modified parameter `transferSide`:
  - enum added: `TO_UM`, `FROM_UM`
  - affected methods:
    - `bnbTransfer()` (`POST /sapi/v1/portfolio/bnb-transfer`)
- Modified parameter `transferType`:
  - enum added: `EARN_TO_FUTURE`, `FUTURE_TO_EARN`
  - affected methods:
    - `getTransferableEarnAssetBalanceForPortfolioMargin()` (`GET /sapi/v1/portfolio/earn-asset-balance`)
    - `transferLdusdtRwusdForPortfolioMargin()` (`POST /sapi/v1/portfolio/earn-asset-transfer`)

## 14.0.4 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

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

## 14.0.0 - 2026-04-20

### Added (1)

#### WebSocket Streams

- Added `PmProAccountUpdate` on `UserDataStreamEventsResponse` list.

## 13.0.0 - 2026-04-15

### Added (3)

#### REST API

- `deleteMarginCallLevel()` (`DELETE /sapi/v1/portfolio/margin-call-level`)
- `getMarginCallLevel()` (`GET /sapi/v1/portfolio/margin-call-level`)
- `setMarginCallLevel()` (`POST /sapi/v1/portfolio/margin-call-level`)

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 12.0.10 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 12.0.9 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 12.0.8 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 12.0.7 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 12.0.6 - 2026-03-19

### Changed (2)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

## 12.0.5 - 2026-03-13

### Changed (1)

- Update `@binance/common` library to version `2.3.5`.

## 12.0.4 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 12.0.3 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 12.0.2 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 12.0.1 - 2026-01-20

### Changed (1)

- Update `@binance/common` library to version `2.3.1`.

## 12.0.0 - 2026-01-13

### Added (2)

#### REST API

- `getDeltaModeStatus()` (`GET /sapi/v1/portfolio/delta-mode`)
- `switchDeltaMode()` (`POST /sapi/v1/portfolio/delta-mode`)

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

## 11.0.0 - 2025-11-20

### Changed (1)

#### REST API

- Renamed `transferLdusdtForPortfolioMargin()` to `transferLdusdtRwusdForPortfolioMargin()`.

## 10.0.1 - 2025-11-18

### Changed (2)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

## 10.0.0 - 2025-11-10

### Removed (2)

#### REST API

- `mintBfusdForPortfolioMargin()` (`POST /sapi/v1/portfolio/mint`)
- `redeemBfusdForPortfolioMargin()` (`POST /sapi/v1/portfolio/redeem`)

## 9.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 9.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 8.0.1 - 2025-10-21

### Changed (1)

- Update `@binance/common` library to version `1.2.6`.

## 8.0.0 - 2025-09-29

### Changed (2)

#### REST API

- Modified response for `mintBfusdForPortfolioMargin()` (`POST /sapi/v1/portfolio/mint`):
  - property `mintRate` added
  - property `rate` deleted

- Modified response for `redeemBfusdForPortfolioMargin()` (`POST /sapi/v1/portfolio/redeem`):
  - property `redeemRate` added
  - property `rate` deleted

## 7.0.5 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 7.0.4 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 7.0.3 - 2025-07-29

### Changed (1)

- Update `@binance/common` library to version `1.2.3`.

## 7.0.2 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 7.0.1 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 7.0.0 - 2025-06-30

### Added (1)

- Support User Data Streams.

### Changed (1)

- Update `@binance/common` library to version `1.1.3`.

## 6.0.4 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 6.0.3 - 2025-06-16

### Changed (2)

- Exposed `@types/ws` dependency.
- Update `@binance/common` library to version `1.1.1`.

## 6.0.2 - 2025-06-05

### Changed (1)

- Update `@binance/common` library to version `1.1.0`.

## 6.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

## 6.0.0 - 2025-05-28

### Changed (1)

- Marked as signed the following endpoints:
  - `POST /sapi/v1/portfolio/repay`
- Updated `@binance/common` library to version `1.0.5`.

## 5.0.0 - 2025-05-26

### Changed (1)

- `queryPortfolioMarginProBankruptcyLoanRepayHistory()` (`GET /sapi/v1/portfolio/pmLoan-history` has been updated to `GET /sapi/v1/portfolio/pmloan-history`)

## 4.0.0 - 2025-04-23

### Changed

- `POST /sapi/v1/portfolio/earn-asset-transfer`

## 3.0.0 - 2025-04-15

### Added

- `GET /sapi/v1/portfolio/earn-asset-balance`
- `POST /sapi/v1/portfolio/earn-asset-balance`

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
