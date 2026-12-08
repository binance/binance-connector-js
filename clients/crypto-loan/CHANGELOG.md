# Changelog

## 11.0.6 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 11.0.5 - 2026-12-04

### Changed (4)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.
- Modified response for `getFlexibleLoanLiquidationHistory()` (`GET /sapi/v2/loan/flexible/liquidation/history`):
  - `rows`.items: property `liquidationFeeCoin` added
  - `rows`.items: item property `liquidationFeeCoin` added

- Modified response field `rows`:
  - items: property `liquidationFeeCoin` added
  - items: item property `liquidationFeeCoin` added
  - affected events:
    - `getFlexibleLoanLiquidationHistoryResponse`

## 11.0.4 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 11.0.3 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 11.0.2 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 11.0.1 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 11.0.0 - 2026-10-22

### Changed (4)

- Removed response schema `getLoanRepaymentHistoryResponse`
- Removed response schema `getLoanBorrowHistoryResponse`
- Removed response schema `getLoanLtvAdjustmentHistoryResponse`
- Removed response schema `getCryptoLoansIncomeHistoryResponse`

### Removed (4)

- `getCryptoLoansIncomeHistory()` (`GET /sapi/v1/loan/income`)
- `getLoanBorrowHistory()` (`GET /sapi/v1/loan/borrow/history`)
- `getLoanLtvAdjustmentHistory()` (`GET /sapi/v1/loan/ltv/adjustment/history`)
- `getLoanRepaymentHistory()` (`GET /sapi/v1/loan/repay/history`)

## 10.0.7 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 10.0.6 - 2026-10-15

### Changed (2)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

## 10.0.5 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 10.0.4 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 10.0.3 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 10.0.2 - 2026-08-25

### Changed (2)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

## 10.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 10.0.0 - 2026-07-13

### Changed (3)

- Modified parameter `direction`:
  - enum added: `ADDITIONAL`, `REDUCED`
  - affected methods:
    - `flexibleLoanAdjustLtv()` (`POST /sapi/v2/loan/flexible/adjust/ltv`)
- Modified parameter `repaymentType`:
  - enum added: `1`, `2`
  - affected methods:
    - `flexibleLoanRepay()` (`POST /sapi/v2/loan/flexible/repay`)
- Modified parameter `type`:
  - enum added: `borrowIn`, `collateralSpent`, `repayAmount`, `collateralReturn`, `addCollateral`, `removeCollateral`, `collateralReturnAfterLiquidation`
  - affected methods:
    - `getCryptoLoansIncomeHistory()` (`GET /sapi/v1/loan/income`)

### Removed (1)

- `checkCollateralRepayRateStableRate()` (`GET /sapi/v1/loan/repay/collateral/rate`)

## 9.0.15 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 9.0.14 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 9.0.13 - 2026-05-21

### Changed (1)

- Update `@binance/common` library to version `2.3.14`.

## 9.0.12 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 9.0.11 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 9.0.10 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 9.0.9 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 9.0.8 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 9.0.7 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 9.0.6 - 2026-03-19

### Changed (2)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

## 9.0.5 - 2026-03-13

### Changed (1)

- Update `@binance/common` library to version `2.3.5`.

## 9.0.4 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 9.0.3 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 9.0.2 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 9.0.1 - 2026-01-20

### Changed (1)

- Update `@binance/common` library to version `2.3.1`.

## 9.0.0 - 2026-01-13

### Added (1)

- `getFlexibleLoanInterestRateHistory()` (`GET /sapi/v2/loan/interestRateHistory`)

### Changed (1)

- Update `@binance/common` library to version `2.2.0`.

## 8.1.1 - 2025-12-19

### Changed (1)

- Update `@binance/common` library to version `2.1.1`.

## 8.1.0 - 2025-12-16

### Changed (2)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

## 8.0.3 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

## 8.0.2 - 2025-11-18

### Changed (2)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

## 8.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 8.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 7.0.1 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 7.0.0 - 2025-08-26

### Changed (2)

- Added parameter `collateralAmount`
  - affected methods:
    - `flexibleLoanBorrow()` (`POST /sapi/v2/loan/flexible/borrow`)
- Added parameter `loanAmount`
  - affected methods:
    - `flexibleLoanBorrow()` (`POST /sapi/v2/loan/flexible/borrow`)

## 6.0.7 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 6.0.6 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 6.0.5 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 6.0.4 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 6.0.3 - 2025-06-16

### Changed (1)

- Update `@binance/common` library to version `1.1.1`.

## 6.0.2 - 2025-06-05

### Changed (1)

- Update `@binance/common` library to version `1.1.0`.

## 6.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

## 6.0.0 - 2025-06-03

### Removed (7)

- `cryptoLoanAdjustLtv()` (`POST /sapi/v1/loan/adjust/ltv`)
- `cryptoLoanBorrow()` (`POST /sapi/v1/loan/borrow`)
- `cryptoLoanCustomizeMarginCall()` (`POST /sapi/v1/loan/customize/margin_call`)
- `cryptoLoanRepay()` (`POST /sapi/v1/loan/repay`)
- `getCollateralAssetsData()` (`GET /sapi/v1/loan/collateral/data`)
- `getLoanOngoingOrders()` (`GET /sapi/v1/loan/ongoing/orders`)
- `getLoanableAssetsData()` (`GET /sapi/v1/loan/loanable/data`)

## 5.0.0 - 2025-05-26

### Removed (1)

- `flexibleLoanCollateralRepayment()` (`POST /sapi/v2/loan/flexible/repay/collateral`)

## 4.0.0 - 2025-05-19

### Changed (1)

- Added parameter `repaymentType` for `flexibleLoanRepay()` (`POST /sapi/v2/loan/flexible/repay`)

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
- Remove unsupported Testnet URL.

## 1.0.0 - 2025-03-24

- Initial release
