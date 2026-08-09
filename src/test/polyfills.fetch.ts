import { fetch, Headers, FormData, Request, Response } from "undici";

// jsdom does not implement the Fetch API. React Router and MSW both need
// these to be present as globals.
Object.assign(global, { fetch, Headers, FormData, Request, Response });
