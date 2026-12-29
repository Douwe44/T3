

import { z } from "zod"
import db from "~~/server/lib/db"

const IdParamsSchema = z.object({
    id: z.coerce.number(),
})

export default defineEventHandler(async (event) => {
    // await new Promise(resolve => setTimeout(resolve, 1000));

    const result = await getValidatedRouterParams(event, IdParamsSchema.safeParse)

    if(!result.success) {
       return sendError(event, createError({
        statusCode: 422,
        statusText: "invalid id",
       }));
    }  
    
    const task = await db.query.tasks.findFirst({
        where:  { id: result.data.id} 
    })

    if(!task) {
       return sendError(event, createError({
        statusCode: 404,
        statusText: "Task not found",
       }));
    }  

    return task;
})