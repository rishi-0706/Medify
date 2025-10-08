import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    timezone:"+05:30",
    dialectOptions:{
      useUTC:false
    },
    define:{
      timestamps:true,
      createdAt:"createdAt",
      updatedAt:"updatedAt"
    }
  }
);

export default sequelize;
