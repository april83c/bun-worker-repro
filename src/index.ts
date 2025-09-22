import { Elysia } from "elysia";

const worker = new Worker("./worker.ts");
worker.addEventListener('close', () => {
  console.log('worker closed')
})

const app = new Elysia().get("/", () => {
  worker.postMessage({ test: Date.now() });
  return "check your console";
}).listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
