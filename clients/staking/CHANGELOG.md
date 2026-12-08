# Changelog

## 9.0.13 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 9.0.12 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 9.0.11 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 9.0.10 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 9.0.9 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 9.0.8 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 9.0.7 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 9.0.6 - 2026-10-15

### Changed (2)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

## 9.0.5 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 9.0.4 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 9.0.3 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 9.0.2 - 2026-08-25

### Changed (2)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

## 9.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 9.0.0 - 2026-07-13

### Changed (6)

- Modified parameter `asset`:
  - enum added: `WBETH`, `BETH`
  - affected methods:
    - `redeemEth()` (`POST /sapi/v1/eth-staking/eth/redeem`)
- Modified parameter `positionId`:
  - type `integer` → `string`
  - affected methods:
    - `getOnChainYieldsLockedRedemptionRecord()` (`GET /sapi/v1/onchain-yields/locked/history/redemptionRecord`)
    - `getOnChainYieldsLockedProductPosition()` (`GET /sapi/v1/onchain-yields/locked/position`)
- Modified parameter `redeemTo`:
  - enum added: `SPOT`, `FLEXIBLE`
  - affected methods:
    - `setOnChainYieldsLockedProductRedeemOption()` (`POST /sapi/v1/onchain-yields/locked/setRedeemOption`)
- Modified parameter `redeemTo`:
  - enum added: `SPOT`, `FLEXIBLE`
  - affected methods:
    - `subscribeOnChainYieldsLockedProduct()` (`POST /sapi/v1/onchain-yields/locked/subscribe`)
- Modified parameter `sourceAccount`:
  - enum added: `SPOT`, `FUND`, `ALL`
  - affected methods:
    - `subscribeOnChainYieldsLockedProduct()` (`POST /sapi/v1/onchain-yields/locked/subscribe`)
- Modified parameter `type`:
  - enum added: `CLAIM`, `DISTRIBUTE`
  - affected methods:
    - `getBoostRewardsHistory()` (`GET /sapi/v1/sol-staking/sol/history/boostRewardsHistory`)

## 8.0.9 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 8.0.8 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 8.0.7 - 2026-05-21

### Changed (1)

- Update `@binance/common` library to version `2.3.14`.

## 8.0.6 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 8.0.5 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 8.0.4 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 8.0.3 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 8.0.2 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 8.0.1 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 8.0.0 - 2026-03-19

### Changed (8)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

- Added parameter `purchaseId`
  - affected methods:
    - `getEthStakingHistory()` (`GET /sapi/v1/eth-staking/eth/history/stakingHistory`)
    - `getSolStakingHistory()` (`GET /sapi/v1/sol-staking/sol/history/stakingHistory`)
- Added parameter `redeemId`
  - affected methods:
    - `getEthRedemptionHistory()` (`GET /sapi/v1/eth-staking/eth/history/redemptionHistory`)
    - `getSolRedemptionHistory()` (`GET /sapi/v1/sol-staking/sol/history/redemptionHistory`)
- Modified response for `redeemEth()` (`POST /sapi/v1/eth-staking/eth/redeem`):
  - property `redeemId` added

- Modified response for `redeemSol()` (`POST /sapi/v1/sol-staking/sol/redeem`):
  - property `redeemId` added

- Modified response for `subscribeSolStaking()` (`POST /sapi/v1/sol-staking/sol/stake`):
  - property `purchaseId` added

- Modified response for `subscribeEthStaking()` (`POST /sapi/v2/eth-staking/eth/stake`):
  - property `purchaseId` added

## 7.1.7 - 2026-03-13

### Changed (1)

- Update `@binance/common` library to version `2.3.5`.

## 7.1.6 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 7.1.5 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 7.1.4 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 7.1.3 - 2026-01-20

### Changed (1)

- Update `@binance/common` library to version `2.3.1`.

## 7.1.2 - 2026-01-13

### Changed (1)

- Update `@binance/common` library to version `2.2.0`.

## 7.1.1 - 2025-12-19

### Changed (1)

- Update `@binance/common` library to version `2.1.1`.

## 7.1.0 - 2025-12-16

### Changed (2)

- Update `@binance/common` library to version `2.1.0`.
- Support request body params on `sendRequest` and `sendSignedRequest` functions.

## 7.0.3 - 2025-11-27

### Changed (1)

- Fixed bug with Configuration exported type.

## 7.0.2 - 2025-11-18

### Changed (2)

- Update `@binance/common` library to version `2.0.1`.
- Replaced deprecated `tsup` with `tsdown` for bundling.

## 7.0.1 - 2025-11-06

### Changed (1)

- Accept `BigInt` as input for all parameters that expect long numbers.

## 7.0.0 - 2025-11-06

### Changed (2)

- Convert long numbers to `BigInt` in all API responses when precision is high.
- Update `@binance/common` library to version `2.0.0`.

## 6.0.0 - 2025-10-30

### Changed (1)

- Modified response for `getCurrentEthStakingQuota()` (`GET /sapi/v1/eth-staking/eth/quota`):
  - property `calculating` added
  - property `redeemable` added
  - property `minStakeAmount` added
  - property `redeemPeriod` added
  - property `stakeable` added
  - property `minRedeemAmount` added
  - property `commissionFee` added

## 5.0.1 - 2025-09-12

### Changed (1)

- Update `@binance/common` library to version `1.2.5`.

## 5.0.0 - 2025-09-09

### Added (3)

- `getSoftStakingProductList()` (`GET /sapi/v1/soft-staking/list`)
- `getSoftStakingRewardsHistory()` (`GET /sapi/v1/soft-staking/history/rewardsRecord`)
- `setSoftStaking()` (`GET /sapi/v1/soft-staking/set`)

## 4.0.0 - 2025-08-19

### Changed (1)

- Modified response for `getOnChainYieldsLockedProductList()` method (`GET /sapi/v1/onchain-yields/locked/list`):
  - `rows`.`detail`.`subscriptionStartTime`: type `string` → `integer`

## 3.0.3 - 2025-08-18

### Changed (1)

- Update `@binance/common` library to version `1.2.4`.

## 3.0.2 - 2025-07-22

### Changed (2)

- Update `@binance/common` library to version `1.2.2`.
- Bump `form-data` from `4.0.2` to `4.0.4` to fix a security issue.

## 3.0.1 - 2025-07-08

### Changed (1)

- Update `@binance/common` library to version `1.2.0`.

## 3.0.0 - 2025-07-01

### Added (12)

- `getOnChainYieldsLockedPersonalLeftQuota()` (`GET /sapi/v1/onchain-yields/locked/personalLeftQuota`)
- `getOnChainYieldsLockedProductList()` (`GET /sapi/v1/onchain-yields/locked/list`)
- `getOnChainYieldsLockedProductPosition()` (`GET /sapi/v1/onchain-yields/locked/position`)
- `getOnChainYieldsLockedRedemptionRecord()` (`GET /sapi/v1/onchain-yields/locked/history/redemptionRecord`)
- `getOnChainYieldsLockedRewardsHistory()` (`GET /sapi/v1/onchain-yields/locked/history/rewardsRecord`)
- `getOnChainYieldsLockedSubscriptionPreview()` (`GET /sapi/v1/onchain-yields/locked/subscriptionPreview`)
- `getOnChainYieldsLockedSubscriptionRecord()` (`GET /sapi/v1/onchain-yields/locked/history/subscriptionRecord`)
- `onChainYieldsAccount()` (`GET /sapi/v1/onchain-yields/account`)
- `redeemOnChainYieldsLockedProduct()` (`POST /sapi/v1/onchain-yields/locked/redeem`)
- `setOnChainYieldsLockedAutoSubscribe()` (`POST /sapi/v1/onchain-yields/locked/setAutoSubscribe`)
- `setOnChainYieldsLockedProductRedeemOption()` (`POST /sapi/v1/onchain-yields/locked/setRedeemOption`)
- `subscribeOnChainYieldsLockedProduct()` (`POST /sapi/v1/onchain-yields/locked/subscribe`)

## 2.0.4 - 2025-06-19

### Changed (1)

- Update `@binance/common` library to version `1.1.2`.

## 2.0.3 - 2025-06-16

### Changed (1)

- Update `@binance/common` library to version `1.1.1`.

## 2.0.2 - 2025-06-05

### Changed (1)

- Update `@binance/common` library to version `1.1.0`.

## 2.0.1 - 2025-06-03

### Changed

- Update `@binance/common` library to version `1.0.6`.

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
