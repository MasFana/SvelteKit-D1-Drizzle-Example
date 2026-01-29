import { drizzle as drizzleD1 } from 'drizzle-orm/d1';
import {drizzle as drizzleLibsql} from 'drizzle-orm/libsql';
import * as schema from './schema';
import {createClient} from '@libsql/client'


export function getDb(database?: D1Database,databaseUrl?: string,) {
    if (database) {
        return drizzleD1(database, { schema });
    } else if (databaseUrl) {
        const client = createClient({
            url: databaseUrl,
        });
        return drizzleLibsql(client, { schema });
    } else {
        throw new Error('No database or databaseUrl provided');
    }
}

export type DrizzleClient = ReturnType<typeof getDb>;