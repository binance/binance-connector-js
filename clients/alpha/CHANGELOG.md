# Changelog

## 4.0.13 - 2026-12-08

### Changed (2)

- Update `@binance/common` library to version `2.5.8`.
- Resolve security vulnerabilities.

## 4.0.12 - 2026-12-04

### Changed (2)

- Update `@binance/common` library to version `2.5.7`.
- Resolve security vulnerabilities.

## 4.0.11 - 2026-11-30

### Changed (1)

- Update `@binance/common` library to version `2.5.6`.

## 4.0.10 - 2026-11-18

### Changed (2)

- Update `@binance/common` library to version `2.5.4`.
- Resolve security vulnerabilities.

## 4.0.9 - 2026-11-09

### Changed (2)

- Update `@binance/common` library to version `2.5.3`.
- Resolve security vulnerabilities.

## 4.0.8 - 2026-10-23

### Changed (2)

- Update `@binance/common` library to version `2.5.2`.
- Resolve security vulnerabilities.

## 4.0.7 - 2026-10-19

### Changed (1)

- Update `@binance/common` library to version `2.5.1`.

## 4.0.6 - 2026-10-15

### Changed (2)

- Update `@binance/common` library to version `2.5.0`.
- Resolve security vulnerabilities.

## 4.0.5 - 2026-10-02

### Changed (2)

- Update `@binance/common` library to version `2.4.10`.
- Resolve security vulnerabilities.

## 4.0.4 - 2026-09-11

### Changed (2)

- Update `@binance/common` library to version `2.4.9`.
- Resolve security vulnerabilities.

## 4.0.3 - 2026-09-03

### Changed (2)

- Update `@binance/common` library to version `2.4.8`.
- Resolve security vulnerabilities.

## 4.0.2 - 2026-08-25

### Changed (2)

- Update `@binance/common` library to version `2.4.6`.
- Resolve security vulnerabilities.

## 4.0.1 - 2026-07-21

### Changed (2)

- Update `@binance/common` library to version `2.4.5`.
- Resolve security vulnerabilities.

## 4.0.0 - 2026-07-16

### Changed (1)

#### WebSocket Streams

- Modified parameter `id`:
  - type `string` → `integer`
  - affected methods:
    - `allBookTickerStream()` (`!bookTicker` stream)
    - `allMiniTickerStream()` (`!miniTicker@arr` stream)
    - `allTickerStream()` (`!ticker@arr` stream)
    - `aggregateTradeStream()` (`<symbol>@aggTrade` stream)
    - `bookTickerStream()` (`<symbol>@bookTicker` stream)
    - `partialDepthStream()` (`<symbol>@depth<levels>@<interval>` stream)
    - `fullDepthStream()` (`<symbol>@fulldepth@<interval>` stream)
    - `klineStream()` (`<symbol>@kline_<interval>` stream)
    - `miniTickerStream()` (`<symbol>@miniTicker` stream)
    - `tickerStream()` (`<symbol>@ticker` stream)
    - `tradeStream()` (`<symbol>@trade` stream)
    - `contractKlineStream()` (`came@<contractAddress>@<chainId>@kline_<interval>` stream)
    - `allTokens24hTickerStream()` (`came@allTokens@ticker24` stream)

## 3.0.0 - 2026-07-16

### Changed (1)

- Modified WebSocket Streams `id` type from string to integer.

## 2.0.0 - 2026-07-13

### Added (2)

#### REST API

- `fullDepth()` (`GET /bapi/defi/v1/public/alpha-trade/fullDepth`)

#### WebSocket Streams

- Support WebSocket streams.

### Changed (1)

#### REST API

- Modified parameter `interval`:
  - enum added: `1s`, `15s`, `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M`
  - affected methods:
    - `klines()` (`GET /bapi/defi/v1/public/alpha-trade/klines`)

## 1.0.16 - 2026-06-18

### Changed (2)

- Update `@binance/common` library to version `2.4.1`.
- Resolve security vulnerabilities.

## 1.0.15 - 2026-06-02

### Changed (1)

- Update `@binance/common` library to version `2.4.0`.

## 1.0.14 - 2026-05-21

### Changed (1)

- Update `@binance/common` library to version `2.3.14`.

## 1.0.13 - 2026-05-06

### Changed (2)

- Update `@binance/common` library to version `2.3.13`.
- Resolve security vulnerabilities on `axios`.

## 1.0.12 - 2026-04-15

### Changed (2)

- Update `@binance/common` library to version `2.3.12`.
- Resolve security vulnerabilities on `axios`.

## 1.0.11 - 2026-04-07

### Changed (1)

- Update `@binance/common` library to version `2.3.11`.

## 1.0.10 - 2026-03-30

### Changed (2)

- Update `@binance/common` library to version `2.3.10`.
- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 1.0.9 - 2026-03-26

### Changed (2)

- Update `@binance/common` library to version `2.3.8`.
- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 1.0.8 - 2026-03-24

### Changed (1)

- Update `@binance/common` library to version `2.3.7`.

## 1.0.7 - 2026-03-19

### Changed (2)

- Update `@binance/common` library to version `2.3.6`.
- Resolve security vulnerabilities on `flatted`.

## 1.0.6 - 2026-03-13

### Changed (1)

- Update `@binance/common` library to version `2.3.5`.

## 1.0.5 - 2026-03-02

### Changed (2)

- Update `@binance/common` library to version `2.3.4`.
- Resolve security vulnerabilities on `minimatch`.

## 1.0.4 - 2026-02-24

### Changed (2)

- Update `@binance/common` library to version `2.3.3`.
- Resolve security vulnerabilities on `axios`.

## 1.0.3 - 2026-02-12

### Changed (1)

- Update `@binance/common` library to version `2.3.2`.

## 1.0.0 - 2026-01-20

- Initial release
