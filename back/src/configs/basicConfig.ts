import "dotenv/config";

interface BasicConfig {
  port: number;
  dataBaseURL: string;
}

const basicConfig: BasicConfig = {
  port: Number(process.env.PORT) || 3000,
  dataBaseURL: process.env.DATABASE_URL || "",
};

export default basicConfig;
