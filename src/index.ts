import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prismaClient = new PrismaClient();
app.use(express.json());
// app.listen(3000, () => {
//   console.log('Server is running on port 3000');
// }
// );

app.get("/", async (req, res) => {
  const data = await prismaClient.user.findMany();
  console.log(data);
  res.json({
    message: data,
  });
});

app.post("/", async (req, res) => {
  await prismaClient.user.create({
    data: {
      username: Math.random().toString(36).substring(7),
      password: Math.random().toString(36).substring(7),
    },
  });
  res.json({
    message: "post endpoint",
  });
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
