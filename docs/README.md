# Board Agnostic documentation

TypeScript library with one API for GPIO, UART and SPI and exchangeable backends. A mock backend lets you write and test hardware code without a board. No backend for a physical board exists yet, and the package is not on npm yet.

## Contents

- [Try it](#try-it)
- [Features](#features)
- [Platforms and technology](#platforms-and-technology)
- [Source code](#source-code)

## Try it

- To install it yourself, follow the steps in the [README](../README.md).
- Watch the [promo video](../assets/demo.mp4).
- See the screenshots in the [README](../README.md).

## Features

- One API for GPIO, UART and SPI
- Mock backend to test without a board
- Backends state what they support, and the library checks it
- Simulated inputs, UART data and SPI replies
- Closes every open resource on shutdown
- Typed errors
- README in five languages

## Platforms and technology

| | |
|---|---|
| Version | 0.1.0 |
| Category | IoT & Hardware |
| Platforms | Node.js |
| Built with | TypeScript, Node.js |

## Source code

The source code is in this repository.

Changes are listed in the [changelog](../CHANGELOG.md).
