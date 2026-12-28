const { app } = require("./graph");
const connectDB = require('../../db/db')

async function testGraph() {
    try {

        await connectDB()
        const result = await app.invoke({
            question: "What is my Annual Wages ?",
            clientId: "CLIENT-102",
        });

        console.log(result);
    } catch (err) {
        console.log("Graph failed error: ", err);
    }
}

testGraph()