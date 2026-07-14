import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient, ServerApiVersion } from "mongodb";
dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 5000;
const uri = process.env.MONGODB_URI;
if (!uri) {
    throw new Error("MONGODB_URI is not defined in .env");
}
app.use(cors());
app.use(express.json());
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});
async function run() {
    try {
        await client.connect();
        await client.db("admin").command({ ping: 1 });
        console.log(" Connected to MongoDB");
    }
    catch (error) {
        console.error(error);
    }
}
run();
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server is running",
    });
});
app.listen(PORT, () => {
    console.log(`Server running on :${PORT}`);
});
//# sourceMappingURL=index.js.map