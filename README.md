# OBS Camera

OBS Camera lets you use your phone (or any device with a camera on your local network) as a camera source in OBS Studio (via browser source) using a WebRTC connection.

## Features

- Secure HTTPS and WebSocket signaling (TLS)
- Broadcast from any device with a camera and browser
- Viewer mode for receiving and displaying the stream
- Simple UI, fullscreen support, and wake lock for uninterrupted streaming
- Builds to a standalone executable

## Intention, Pros, and Cons

I created this project to use my phone's camera in OBS via the browser source.
A key advantage is the ability to easily customize the video output in OBS using custom CSS, such as making the video circular.

Currently, the streaming quality is not optimal, and I have not found a solution yet. The quality improves over time after starting the stream (but won't be the best), typically taking 30 to 60 seconds.

## Caution ⚠️

This project is not intended to be published online. It is designed to work offline on your local network. Exposing the server to the internet may introduce security vulnerabilities if you are not careful.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 26 or later (needed to build the executable)
- [pnpm](https://pnpm.io/)
- TLS certificates. [`mkcert`](https://github.com/FiloSottile/mkcert) is an easy way to create them.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/femincan/obs-camera.git
   cd obs-camera
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Create the TLS certificates, replacing `<your-local-ip>` with your computer's local IP address:

   ```bash
   mkdir cert
   mkcert -install
   mkcert -key-file cert/key.pem -cert-file cert/cert.pem localhost 127.0.0.1 <your-local-ip>
   ```

### Build and Run

Build the executable:

```bash
pnpm build
```

Then start the server from the project root:

```bash
./build/server        # macOS / Linux
.\build\server.exe    # Windows
```

The server will be available at `https://<your-local-ip>:3000`.

## Usage

- **Broadcast:** Open `https://<your-local-ip>:3000/broadcast` on your phone or other device with a camera. The page is pure black to reduce battery usage on AMOLED screens. Double tap anywhere to enable fullscreen and wake lock, and double tap again to disable them.
- **View:** Open `https://<your-local-ip>:3000/view` in an OBS Studio browser source, or in any browser, to view the stream.

## Project Structure

- `src/` - Source code (entry point: `src/index.tsx`)
- `cert/` - TLS certificates (you create this directory)
- `dist/` - Bundled JavaScript output
- `build/` - Executable
- `tsdown.config.ts` - Build configuration

## Security

- Keep `cert/` out of version control.
- Keep your TLS certificates and private key private. Do not share or publish them.

**Important:** This project is designed for local/offline use only. It should not be deployed to the public internet. If you do so, you are responsible for implementing proper authentication, TLS from a trusted CA, and access restrictions.

## License

This project is licensed under the [MIT](LICENSE) license.
