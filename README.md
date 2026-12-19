# Taskify client

A React and Vite frontend for managing tasks. Create, edit, and delete tasks, and filter the list by status or priority. The client listens for task changes over Socket.IO.

## Run locally

The lockfile pins Vite 7, which requires Node.js 20.19+ on the 20.x line or 22.12 or later. Use a supported Node.js LTS release that meets that requirement.

```sh
git clone https://github.com/muhammed-ijlan/taskify-client.git
cd taskify-client
npm ci
```

Start the companion [Taskify server](https://github.com/muhammed-ijlan/taskify-server) separately. In the client repository root, create a `.env.local` file with the server's base URL. For example, if the backend is running on its default local port:

```dotenv
VITE_APP_API_URI=http://localhost:3000
```

The same URL is used for HTTP requests and the Socket.IO connection. If your backend uses a different host or port, change the value and restart Vite.

Run `npm run dev` from the client repository root, then open the URL printed by Vite (normally [http://localhost:5173](http://localhost:5173)). The Vite server serves the UI; task data and real-time updates still require the backend. If the UI opens but requests fail, check the backend URL and whether it accepts requests from the frontend's origin.

## Other commands

- `npm run lint`: run ESLint.
- `npm run build`: type-check and bundle the client.
- `npm run preview`: serve the production build locally after building.

## License

This project is licensed under the MIT License.
