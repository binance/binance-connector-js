# Changelog

## 10.0.14 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 10.0.13 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 10.0.12 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 10.0.11 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 10.0.10 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 10.0.9 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 10.0.8 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 10.0.7 - 2026-10-15

### Changed (2)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

## 10.0.6 - 2026-10-08

### Changed (2)

- Modified response for `getVIPLoanRepaymentHistory()` (`GET /sapi/v1/loan/vip/repay/history`):
  - `rows`.items: property `repayInterest` added
  - `rows`.items: property `repayPrincipal` added
  - `rows`.items: item property `repayInterest` added
  - `rows`.items: item property `repayPrincipal` added

- Modified response field `rows`:
  - items: property `repayInterest` added
  - items: property `repayPrincipal` added
  - items: item property `repayInterest` added
  - items: item property `repayPrincipal` added
  - affected events:
    - `getVIPLoanRepaymentHistoryResponse`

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

### Added (1)

- `getVIPLoanRepaymentHistory()` (`GET /sapi/v1/loan/vip/repay/history`)

## 9.0.1 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 9.0.0 - 2026-06-16

### Added (2)

- `queryVIPLoanFixedRateMarket()` (`GET /sapi/v1/loan/vip/fixed/market`)
- `vipLoanFixedRateBorrow()` (`POST /sapi/v1/loan/vip/fixed/borrow`)

## 8.0.13 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 8.0.12 - 2026-05-21

### Changed (1)

- Update `@binance/common` library to version `2.3.14`.

## 8.0.11 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 8.0.10 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 8.0.9 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 8.0.8 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 8.0.7 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 8.0.6 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 8.0.5 - 2026-03-19

### Changed (2)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

## 8.0.4 - 2026-03-13

### Changed (1)

- Update `@binance/common` library to version `2.3.5`.

## 8.0.3 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 8.0.2 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 8.0.1 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 8.0.0 - 2026-01-20

### Changed (2)

- Update `@binance/common` library to version `2.3.1`.

- Modified response for `getVIPLoanOngoingOrders()` (`GET /sapi/v1/loan/vip/ongoing/orders`):
  - `rows`.items: property `loanRate` added
  - `rows`.items: item property `loanRate` added

## 7.0.0 - 2026-01-13

### Added (2)

- `getVIPLoanAccruedInterest()` (`GET /sapi/v1/loan/vip/accruedInterest`)
- `getVIPLoanInterestRateHistory()` (`GET /sapi/v1/loan/vip/interestRateHistory`)

### Changed (1)

- Update `@binance/common` library to version `2.2.0`.

## 6.1.1 - 2025-12-19

### Changed (1)

- Update `@binance/common` library to version `2.1.1`.

## 6.1.0 - 2025-12-16

### Changed (2)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

## 6.0.3 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

## 6.0.2 - 2025-11-18

### Changed (2)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

## 6.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 6.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 5.0.1 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 5.0.0 - 2025-08-26

### Changed (1)

- Added parameter `loanTerm`
  - affected methods:
    - `vipLoanBorrow()` (`POST /sapi/v1/loan/vip/borrow`)

## 4.0.3 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 4.0.2 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 4.0.1 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 4.0.0 - 2025-06-30

### Changed (1)

- Renamed `VipLoan` class to `VIPLoan`.

## 3.0.4 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 3.0.3 - 2025-06-16

### Changed (1)

- Update `@binance/common` library to version `1.1.1`.

## 3.0.2 - 2025-06-05

### Changed (1)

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
- Remove unsupported Testnet URL.

## 1.0.0 - 2025-03-24

- Initial release
