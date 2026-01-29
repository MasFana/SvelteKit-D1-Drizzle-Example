import type { Handle } from "@sveltejs/kit";
import {env} from '$env/dynamic/private';
import {getDb} from '$lib/server/db';

export const handle: Handle = async ({ event, resolve }) => {
    const databaseUrl = env.DATABASE_URL;
    event.locals.db = getDb(event.platform?.env.blog, databaseUrl);
    const response = await resolve(event);
    return response;
};