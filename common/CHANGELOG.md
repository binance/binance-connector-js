# Changelog

## 2.5.8 - 2026-12-09

### Changed (1)

- Resolve security vulnerabilities.

## 2.5.7 - 2026-12-03

### Changed (5)

- Fixed a WebSocket opened by scheduled renewal never reconnecting after it closed. The renewed connection is now treated as the active one and reconnects with its existing subscriptions.
- Fixed WebSocket retries outliving `disconnect()` or a rejected first `connect()`. Sockets, timers, queued retries and pending renewals are now disposed regardless of connection state, and `WebsocketStreamsBase.disconnect()` waits for that disposal. Calling `connect()` on an instance after `disconnect()` now rejects immediately with `Websocket connection is closed.` instead of timing out.
- Fixed `disconnect()` during a reconnect handshake crashing Node.js with `WebSocket was closed before the connection was established`.
- Fixed subscriptions queued while disconnected (for example from the `close` callback) throwing `Unable to send message — connection is not available.` on reconnect. They are now flushed after the connection is marked ready, and respect `disconnect()` or `unsubscribe()` called from an `open` callback.
- Added protected `isDisposed` and `abortConnect()` members to `WebsocketCommon`.

## 2.5.6 - 2026-11-26

### Changed (1)

- Fixed an unhandled `error` event that terminated the process when a WebSocket connection attempt failed and no `error` listener was registered. This affected the first `connect()` call, which now rejects with the underlying error, as well as reconnection attempts in `WebsocketAPIBase` and `WebsocketStreamsBase`.

## 2.5.5 - 2026-11-18

### Added (1)

- Added `STOCK_OPTIONS_REST_API_PROD_URL` and `STOCK_OPTIONS_WS_STREAMS_PROD_URL` constants for Stock Options REST API and WebSocket Streams production URLs.

## 2.5.4 - 2026-11-17

### Changed (1)

- Resolve security vulnerabilities.

## 2.5.3 - 2026-11-05

### Changed (1)

- Resolve security vulnerabilities.

## 2.5.2 - 2026-10-23

### Changed (1)

- Resolve security vulnerabilities.

## 2.5.1 - 2026-10-19

### Added (1)

- Added `replaceWebsocketStreamsPlaceholdersPreserveCase()`, which builds a stream name without lowercasing any value.

## 2.5.0 - 2026-10-15

### Added (3)

- Added support for signed WebSocket Streams via new `apiKey`, `apiSecret`, `privateKey` and `privateKeyPassphrase` options on `ConfigurationWebsocketStreams`.
- Added `CMS_WS_STREAMS_PROD_URL` and `W3W_PREDICTION_WS_STREAMS_PROD_URL` constants for CMS and W3W Prediction WebSocket Streams production URLs.
- Added optional `transportCode` field on `NetworkError` exposing the HTTP client's transport error code (e.g. `ECONNREFUSED`, `ENOTFOUND`, `ECONNABORTED`) for REST requests that fail without a response. Only the code string is kept; request config, headers and signed URLs are not retained.

### Changed (1)

- REST requests that exhaust their retries on network failures now throw `NetworkError` (previously a plain `Error`). The message `Request failed after N retries` is unchanged.

## 2.4.10 - 2026-10-02

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.9 - 2026-09-11

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.8 - 2026-09-03

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.7 - 2026-08-31

### Added (1)

- Added `STOCKS_REST_API_PROD_URL` and `STOCKS_WS_STREAMS_PROD_URL` constants for Stocks REST API and WebSocket Streams production URLs.

## 2.4.6 - 2026-08-25

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.5 - 2026-07-21

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.4 - 2026-07-14

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.3 - 2026-07-13

### Added (1)

- Added `ALPHA_WS_STREAMS_PROD_URL` constant for Alpha WebSocket Streams production URL.

## 2.4.2 - 2026-06-25

### Added (1)

- Added `W3W_PREDICTION_REST_API_PROD_URL` constant for W3W Prediction REST API production URL.

## 2.4.1 - 2026-06-18

### Changed (1)

- Resolve security vulnerabilities.

## 2.4.0 - 2026-06-02

### Added (1)

- Added `headerParams` argument to `sendRequest` for passing per-request headers.

### Changed (1)

- Removed Derivatives Trading Portfolio Margin REST API and WS Streams Testnet URL constants.

## 2.3.14 - 2026-05-21

### Changed (1)

- Resolve security vulnerabilities on `ws`.

## 2.3.13 - 2026-05-06

### Changed (1)

- Resolve security vulnerabilities on `axios`.

## 2.3.12 - 2026-04-14

### Changed (1)

- Resolve security vulnerabilities on `axios`.

## 2.3.11 - 2026-04-07

### Changed (1)

- Update user agent override to accept both `binance-cli` and `binance-skill`.

## 2.3.10 - 2026-03-30

### Changed (1)

- Override user agent when `BINANCE_CONNECTOR_JS_USER_AGENT` environment variable is set for `binance-cli`.

## 2.3.9 - 2026-03-30

### Changed (1)

- Resolve security vulnerabilities on `handlebars` (bump version from `4.7.8` to `4.7.9`) and `brace-expansion` (bump version from `1.1.12` to `1.1.13`).

## 2.3.8 - 2026-03-26

### Changed (1)

- Resolve security vulnerabilities on `picomatch` (bump version from `2.3.1` to `2.3.2`).

## 2.3.7 - 2026-03-24

### Changed (1)

- Fix bug with exposing secrets on messages logging.

## 2.3.6 - 2026-03-19

### Changed (1)

- Resolve security vulnerabilities on `flatted`.

## 2.3.5 - 2026-03-12

### Added (1)

- Handle `serverShutdown` event.

### Changed (1)

- Fixed bug with PING/PONG mechanism on Bun.

## 2.3.4 - 2026-03-02

### Changed (1)

- Resolve security vulnerabilities on `minimatch`.

## 2.3.3 - 2026-02-24

### Changed (1)

- Resolve security vulnerabilities on `axios`.

## 2.3.2 - 2026-02-12

### Changed (1)

- Resolve security vulnerabilities on `axios`.

## 2.3.1 - 2026-01-20

### Added (1)

- Added `ALPHA_REST_API_PROD_URL` constant.

## 2.3.0 - 2026-01-16

### Added (1)

- Exposed error code on REST API response errors.

## 2.2.0 - 2026-01-13

### Added (1)

- Support Dertivatives Trading Options different WS Streams URL paths.

## 2.1.1 - 2025-12-18

### Changed (1)

- Support integer randomisation on WS streams subscription/unsubscription.

## 2.1.0 - 2025-12-16

### Changed (1)

- Support request body params.

## 2.0.1 - 2025-11-18

### Changed (1)

- Replaced deprecated `tsup` with `tsdown` for bundling.

## 2.0.0 - 2025-11-06

### Changed (1)

- Using `json-with-bigint` library for all JSON parsing to handle large integers consistently.

## 1.2.6 - 2025-10-21

### Changed (2)

- Fixed bug with `reconnectionPending` flag not being reset after reconnection.
- Fixed memory leak on terminated WebSockets not cleaned up during reconnection.

## 1.2.5 - 2025-09-12

### Changed (2)

- Fixed bug with query params serialisation on REST API requests.
- Addressed `axios` vulnerabilities.

## 1.2.4 - 2025-08-18

### Changed (1)

- Fixed bug with HTTP proxy protocol was not being applied correctly.

## 1.2.3 - 2025-07-29

### Changed (1)

- Fixed memory leak on WebSocket API connection timers.

## 1.2.2 - 2025-07-22

### Changed (2)

- Fixed bug with scientific numbers representation.
- Use `LOG_LEVEL` environment variable to override log level.

## 1.2.1 - 2025-07-14

### Changed (2)

- Fixed bug on `sendMessage` with response type on session requests.
- Improved logging.

## 1.2.0 - 2025-07-08

### Added (2)

- Support custom Headers on REST API requests (`customHeaders` option on `ConfigurationRestAPI`).
- Support automatic session re-logon on reconncetions/renewals when session is already logged on (`autoSessionReLogon` option on `ConfigurationWebsocketAPI`).

## 1.1.3 - 2025-06-30

### Added (1)

- Added Stream URLs for Portfolio Margin (Classic and Pro) and Margin Trading Data Streams.

## 1.1.2 - 2025-06-19

### Added (1)

- Added `User-Agent` to `WebsocketAPI` and `WebsocketStreams` connections.

## 1.1.1 - 2025-06-16

### Changed (4)

- Modified `keepAlive` logic to respect `httpsAgent` configuration if set.
- Exposed `ws` TS types.
- Fixed bug with array stringification on REST API requests.
- Cache signature generation.

## 1.1.0 - 2025-06-05

### Added (1)

- Added support for async stream callbacks.

### Changed (2)

- Fixed bug on `configuration.httpsAgent` when `keepAlive` is `true`.
- Fixed bug on HTTP requests JSON parsing.

## 1.0.6 - 2025-06-03

### Changed

- Fixed bug on `ConfigurationRestAPI` not respecting `baseOptions` parameters.

## 1.0.5 - 2025-05-28

### Changed

- Updated `DERIVATIVES_TRADING_PORTFOLIO_MARGIN_PRO_REST_API_PROD_URL` to `https://api.binance.com`.
- Removed `DERIVATIVES_TRADING_PORTFOLIO_MARGIN_PRO_REST_API_TESTNET_URL`.

## 1.0.4 - 2025-05-13

### Added

- Support streams on Websocket APIs.

## 1.0.3 - 2025-05-12

### Changed

- Fixed bug on `WebsocketApiResponse` data parsing.

## 1.0.2 - 2025-04-10

### Changed

- Update `replaceWebsocketStreamsPlaceholders` function to parse `updateSpeed` properly.

## 1.0.1 - 2025-04-07

- Fix bug on `httpRequestFunction` error parsing.
- Remove unsupported Testnet URLs for `/sapi` BUs.

## 1.0.0 - 2025-03-24

- Initial release
