# ToolsPlus Open Source

A browser-based utility collection maintained by Yash Gowda. This is a standalone, open-source edition of the original ToolsPlus project, separated from its private deployment configuration.

## Features

The catalog contains 103 entries: 13 interactive tools and 90 directory entries. Directory entries are discovery placeholders, not functioning utilities.

Interactive tools: QR code generator, password generator, word counter, image compressor, background remover, caption generator, hashtag generator, meta-tag generator, JSON formatter, color picker, BMI calculator, GST calculator and age calculator. Caption and hashtag generators use local templates, not a hosted AI model.

## Quick start

Use a modern browser. From this directory run:

```sh
python3 -m http.server 8000
````

Open http://localhost:8000/. No build step or API key is required. Network access is used for some visual assets, the Lucide CDN, and QR code generation.

## Privacy and safety

- QR generation transmits the entered value to api.qrserver.com and requests confirmation first. Do not enter private or sensitive values.
- Password generation uses browser Web Crypto with unbiased sampling. The release does not include the original site's analytics and verification configuration.
- The BMI and GST calculators are educational estimates, not professional advice. Validate any consequential outputs independently.
- The original site configuration and deployment history are intentionally excluded. External services and third-party assets remain subject to their own terms.

## Contributing

Contributions are welcome. Open an issue to describe a bug or propose a tool before starting major changes. Keep changes scoped, update documentation, and manually test affected tools in a modern browser. Please do not commit credentials, private user data, or production configuration.

## License

Original project source code is available under the MIT License (see LICENSE). Third-party libraries, services and assets retain their respective terms. The ToolsPlus name and logo are not licensed as trademarks.
