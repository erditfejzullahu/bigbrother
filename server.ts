import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server } from "socket.io";
import { PrismaClient } from "@prisma/client";
import { initializeCronJobs } from "./lib/cron-jobs";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.NODE_ENV === "production" ? "shikobigbrother.com" : "localhost";
console.log(hostname);

const port = 4007;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();
const prisma = new PrismaClient();

app.prepare().then(() => {
  // Initialize cron jobs
  initializeCronJobs();
  const httpServer = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url!, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error("Error occurred handling", req.url, err);
      res.statusCode = 500;
      res.end("internal server error");
    }
  });

  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    console.log("Client connected");

    socket.on("message", async (data) => {
      // data: { content: string, userId: string, imageUrl?: string }
      console.log("Received message data:", data);

      // Allow empty content if there's an image
      if ((!data.content && !data.imageUrl) || !data.userId) return;

      try {
        const messageData = {
          content: data.content,
          userId: data.userId,
          imageUrl: data.imageUrl || null,
        };

        console.log("Creating message with data:", messageData);

        const message = await prisma.message.create({
          data: messageData,
          include: {
            user: {
              select: {
                username: true,
                image: true,
                usernameColor: true,
              },
            },
          },
        });

        console.log("Created message:", message);
        io.emit("message", message);
      } catch (e) {
        console.error("Error saving message", e);
      }
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
