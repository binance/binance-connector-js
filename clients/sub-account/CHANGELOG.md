# Changelog

## 16.1.5 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 16.1.4 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 16.1.3 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 16.1.2 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 16.1.1 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 16.1.0 - 2026-10-27

### Added (1)

- `createSubAccountApiKeyV2()` (`POST /sapi/v2/sub-account/subAccountApi`)

### Changed (9)

- Added parameter `canFixApiReading`
  - affected methods:
    - `createSubAccountApiKey()` (`POST /sapi/v1/sub-account/subAccountApi`)
    - `modifySubAccountApiKeyPermission()` (`POST /sapi/v1/sub-account/subAccountApiPermission`)
- Added parameter `canFixApiTrading`
  - affected methods:
    - `createSubAccountApiKey()` (`POST /sapi/v1/sub-account/subAccountApi`)
    - `modifySubAccountApiKeyPermission()` (`POST /sapi/v1/sub-account/subAccountApiPermission`)
- Modified response for `querySubAccountApiKey()` (`GET /sapi/v1/sub-account/subAccountApi`):
  - `rows`.items: property `canFixApiReading` added
  - `rows`.items: property `canFixApiTrading` added
  - `rows`.items: item property `canFixApiReading` added
  - `rows`.items: item property `canFixApiTrading` added

- Modified response for `createSubAccountApiKey()` (`POST /sapi/v1/sub-account/subAccountApi`):
  - property `canFixApiTrading` added
  - property `canFixApiReading` added

- Modified response for `modifySubAccountApiKeyPermission()` (`POST /sapi/v1/sub-account/subAccountApiPermission`):
  - property `canFixApiReading` added
  - property `canFixApiTrading` added

- Added response field `canFixApiReading`
  - affected events:
    - `createSubAccountApiKeyResponse`
    - `modifySubAccountApiKeyPermissionResponse`
- Added response field `canFixApiTrading`
  - affected events:
    - `createSubAccountApiKeyResponse`
    - `modifySubAccountApiKeyPermissionResponse`
- Modified response field `rows`:
  - items: property `canFixApiReading` added
  - items: property `canFixApiTrading` added
  - items: item property `canFixApiReading` added
  - items: item property `canFixApiTrading` added
  - affected events:
    - `querySubAccountApiKeyResponse`
- Added response schema `createSubAccountApiKeyV2Response`

## 16.0.7 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 16.0.6 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 16.0.5 - 2026-10-15

### Changed (2)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

## 16.0.4 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 16.0.3 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 16.0.2 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 16.0.1 - 2026-08-25

### Changed (2)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

## 16.0.0 - 2026-08-24

### Changed (4)

- Added parameter `productType`
  - affected methods:
    - `getMovePositionHistoryForSubAccount()` (`GET /sapi/v1/sub-account/futures/move-position`)
- Modified parameter `productType`:
  - enum added: `OPTION`
  - affected methods:
    - `movePositionForSubAccount()` (`POST /sapi/v1/sub-account/futures/move-position`)
- Modified response for `movePositionForSubAccount()` (`POST /sapi/v1/sub-account/futures/move-position`):
  - `movePositionOrders`.items.`positionSide`: nullable `false` → `true`
  - `movePositionOrders`.items.`positionSide`: nullable `false` → `true`

- Modified response field `movePositionOrders`:
  - items.`positionSide`: nullable `false` → `true`
  - items.`positionSide`: nullable `false` → `true`
  - affected events:
    - `movePositionForSubAccountResponse`

## 15.0.0 - 2026-07-29

### Changed (1)

- Modified response for `querySubAccountApiKey()` (`GET /sapi/v1/sub-account/subAccountApi`):
  - property `rows` added
  - property `list` deleted

## 14.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 14.0.0 - 2026-07-13

### Added (4)

- `createSubAccountApiKey()` (`POST /sapi/v1/sub-account/subAccountApi`)
- `deleteSubAccountApiKey()` (`DELETE /sapi/v1/sub-account/subAccountApi`)
- `modifySubAccountApiKeyPermission()` (`POST /sapi/v1/sub-account/subAccountApiPermission`)
- `querySubAccountApiKey()` (`GET /sapi/v1/sub-account/subAccountApi`)

### Changed (6)

- Modified parameter `fromAccountType`:
  - enum added: `SPOT`, `USDT_FUTURE`, `COIN_FUTURE`, `MARGIN`, `ISOLATED_MARGIN`
  - affected methods:
    - `universalTransfer()` (`POST /sapi/v1/sub-account/universalTransfer`)
- Modified parameter `productType`:
  - enum added: `UM`
  - affected methods:
    - `movePositionForSubAccount()` (`POST /sapi/v1/sub-account/futures/move-position`)
- Modified parameter `status`:
  - type `string` → `integer`
  - affected methods:
    - `addIpRestrictionForSubAccountApiKey()` (`POST /sapi/v2/sub-account/subAccountApi/ipRestriction`)
- Modified parameter `toAccountType`:
  - enum added: `SPOT`, `USDT_FUTURE`, `COIN_FUTURE`, `MARGIN`, `ISOLATED_MARGIN`
  - affected methods:
    - `universalTransfer()` (`POST /sapi/v1/sub-account/universalTransfer`)
- Modified parameter `transferFunctionAccountType`:
  - enum added: `SPOT`, `MARGIN`, `ISOLATED_MARGIN`, `USDT_FUTURE`, `COIN_FUTURE`
  - affected methods:
    - `queryManagedSubAccountTransferLogSubAccountTrading()` (`GET /sapi/v1/managed-subaccount/query-trans-log`)
    - `queryManagedSubAccountTransferLogMasterAccountInvestor()` (`GET /sapi/v1/managed-subaccount/queryTransLogForInvestor`)
    - `queryManagedSubAccountTransferLogMasterAccountTrading()` (`GET /sapi/v1/managed-subaccount/queryTransLogForTradeParent`)
- Modified parameter `type`:
  - enum added: `SPOT`, `MARGIN`, `FUTURES`
  - affected methods:
    - `queryManagedSubAccountSnapshot()` (`GET /sapi/v1/managed-subaccount/accountSnapshot`)

## 13.0.1 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 13.0.0 - 2026-06-05

### Changed (1)

- Added parameter `includeSource`
  - affected methods:
    - `getSubAccountDepositHistory()` (`GET /sapi/v1/capital/deposit/subHisrec`)

## 12.0.3 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 12.0.2 - 2026-05-21

### Changed (1)

- Update `@binance/common` library to version `2.3.14`.

## 12.0.1 - 2026-05-07

### Changed (1)

- Resolve security vulnerabilities on `axios`.

## 12.0.0 - 2026-05-06

### Changed (4)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.
- Added parameter `rows`
  - affected methods:
    - `getMovePositionHistoryForSubAccount()` (`GET /sapi/v1/sub-account/futures/move-position`)
- Deleted parameter `row`
  - affected methods:
    - `getMovePositionHistoryForSubAccount()` (`GET /sapi/v1/sub-account/futures/move-position`)

## 11.0.10 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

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

### Changed (2)

- Added parameter `limit`
  - affected methods:
    - `getSummaryOfSubAccountsFuturesAccount()` (`GET /sapi/v1/sub-account/futures/accountSummary`)
- Added parameter `page`
  - affected methods:
    - `getSummaryOfSubAccountsFuturesAccount()` (`GET /sapi/v1/sub-account/futures/accountSummary`)

## 10.1.3 - 2026-01-20

### Changed (1)

- Update `@binance/common` library to version `2.3.1`.

## 10.1.2 - 2026-01-13

### Changed (1)

- Update `@binance/common` library to version `2.2.0`.

## 10.1.1 - 2025-12-19

### Changed (1)

- Update `@binance/common` library to version `2.1.1`.

## 10.1.0 - 2025-12-16

### Changed (2)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

## 10.0.3 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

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

## 9.0.0 - 2025-10-02

### Changed (1)

- Modified parameter `orderArgs`:
  - item property `quantity` added
  - item property `symbol` added
  - item property `positionSide` added
  - affected methods:
    - `movePositionForSubAccount()` (`POST /sapi/v1/sub-account/futures/move-position`)

## 8.0.0 - 2025-09-19

### Changed (1)

- Modified parameter `email`:
  - required: `true` → `false`
  - affected methods:
    - `querySubAccountTransactionStatistics()` (`GET /sapi/v1/sub-account/transaction-statistics`)

## 7.0.6 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 7.0.5 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 7.0.4 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 7.0.3 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 7.0.2 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 7.0.1 - 2025-06-16

### Changed (1)

- Update `@binance/common` library to version `1.1.1`.

## 7.0.0 - 2025-06-05

### Changed (1)

- Update `@binance/common` library to version `1.1.0`.

### Removed (2)

- `enableLeverageTokenForSubAccount()` (`POST /sapi/v1/sub-account/blvt/enable`)
- `enableMarginForSubAccount()` (`POST /sapi/v1/sub-account/margin/enable`)

## 6.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

## 6.0.0 - 2025-05-26

### Changed (1)

- Modified parameter `ipAddress` for the following methods:
  - `addIpRestrictionForSubAccountApiKey()` (`POST /sapi/v2/sub-account/subAccountApi/ipRestriction`)
  - `deleteIpListForASubAccountApiKey()` (`DELETE /sapi/v1/sub-account/subAccountApi/ipRestriction/ipList`)

## 5.0.0 - 2025-05-14

### Changed

- Updated response types.

## 4.0.0 - 2025-04-23

### Changed

- Marked as signed the following endpoints:
  - `GET /sapi/v1/sub-account/transfer/subUserHistory`
  - `POST /sapi/v1/sub-account/transfer/subToMaster`
  - `POST /sapi/v1/sub-account/transfer/subToSub`
  - `POST /sapi/v1/managed-subaccount/deposit`
  - `GET /sapi/v1/managed-subaccount/asset`
  - `GET /sapi/v1/managed-subaccount/accountSnapshot`
  - `POST /sapi/v1/managed-subaccount/withdraw`

## 3.0.1 - 2025-04-15

### Changed

- Correctly marked endpoints as signed.

## 3.0.0 - 2025-04-10

### Changed

- Update `@binance/common` library to version `1.0.2`.
- Update examples.

### Removed

- Remove unused error reponses.

## 2.0.1 - 2025-04-07

- Update `@binance/common` library to version `1.0.1`.
- Remove unsupported Testnet URL.

## 2.0.0 - 2025-03-28

### Added

- `GET /sapi/v1/sub-account/futures/move-position`
- `POST /sapi/v1/sub-account/futures/move-position`

## 1.0.0 - 2025-03-24

- Initial release
