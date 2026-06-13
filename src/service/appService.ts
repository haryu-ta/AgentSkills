/**
 * アプリケーションのビジネスロジックを管理するサービスクラス。
 */
export class AppService {
	/**
	 * /top エンドポイント用の処理。意図的に例外を発生させます。
	 */
	public async processTopRequest(): Promise<never> {
		throw new Error("Service layer exception occurred at /top endpoint");
	}
}