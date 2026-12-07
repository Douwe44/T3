export default defineEventHandler(async() => {
    // await new Promise(resolve => setTimeout(resolve, 2000));
    // return sendError(event, createError({
    //     statusCode: 500,
    //     statusText: "boobdiedoop what did you do?",
    // }))

    return [{
        id: 1,
        title: "bla",
        done: false,
    },
    {
        id: 2,
        title: "blabla",
        done: false,
    }];

});