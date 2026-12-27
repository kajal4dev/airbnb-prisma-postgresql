import dotenv from "dotenv";
dotenv.config();

// import {Pool} from "pg";

// const pool = new Pool({
//     connectionString : process.env.DATABASE_URL
// });

// pool.on("connect",()=>{
//     console.log("PostgreSQL connected");
// });

// pool.on("error",()=>{
//     console.log("PostgreSQL not connected");
// });

// export default pool;


import { PrismaClient } from "../../prisma/src/generated/prisma/index.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

export default prisma;