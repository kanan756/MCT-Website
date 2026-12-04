import mysql from "mysql2/promise";

declare global {
  // eslint-disable-next-line no-var
  var _mctMysqlPool: mysql.Pool | undefined;
}

export function isMySQLConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.MYSQL_HOST ||
      process.env.NODE_ENV === "development"
  );
}

export function getPool(): mysql.Pool {
  if (!global._mctMysqlPool) {
    if (process.env.DATABASE_URL) {
      global._mctMysqlPool = mysql.createPool({
        uri: process.env.DATABASE_URL,
        ssl: { minVersion: "TLSv1.2" },
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });
    } else {
      global._mctMysqlPool = mysql.createPool({
        host: process.env.MYSQL_HOST || "127.0.0.1",
        port: Number(process.env.MYSQL_PORT || 3306),
        user: process.env.MYSQL_USER || "root",
        password: process.env.MYSQL_PASSWORD || "",
        database: process.env.MYSQL_DATABASE || "mct_website",
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });
    }
  }
  return global._mctMysqlPool;
}

export async function queryRows<T = Record<string, unknown>>(
  sql: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: any[] = []
): Promise<T[]> {
  const pool = getPool();
  const [rows] = await pool.execute(sql, params);
  return rows as T[];
}

export async function executeQuery(
  sql: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: any[] = []
): Promise<mysql.ResultSetHeader> {
  const pool = getPool();
  const [result] = await pool.execute(sql, params);
  return result as mysql.ResultSetHeader;
}
