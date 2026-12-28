import { drizzle } from "drizzle-orm/libsql/node";

import env from "../env";
import { relations } from './relations'

export const db = drizzle({ 
	connection: {
		url: env.TURSO_DATABASE_URL!,
		authToken: env.TURSO_AUTH_TOKEN!,
	},
	relations,
});
export default db;