import express from "express";
import appController from "./controller/appController";
import { errorHandler } from "./middleware/errorHandler";

// Expressアプリケーションのインスタンスを作成
const app = express();
const PORT = Number(process.env.PORT) || 3000;

// JSONリクエストボディをパースするためのミドルウェアを追加
app.use(express.json());

// ルートエンドポイントのルーティング
app.use("/", appController);

// グローバルエラーハンドリングミドルウェアを最後に配置
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}. 開発アゲてこー！🔥`);
});
