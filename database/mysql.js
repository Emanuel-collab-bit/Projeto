import { Sequelize } from "sequelize";
import pg from 'pg';

const mysql = new Sequelize({
    dialect: 'postgres',
    dialectModule: pg,
    host: 'dpg-d4omn7shg0os73dju2b0-a',
    port: '5432',
    database: 'database_projeto_i3a',
    username: 'user_database_projeto_i3a',
    password: '3FdQWkpG1hg7FPLrwbt7yijYB7FPEX5H'
});

export default mysql;

/*import { Sequelize } from "sequelize";
import mysql2 from "mysql2";

const mysql = new Sequelize({
    dialect: 'mysql',
    dialectModule: mysql2,
    host: 'localhost',
    port: '3306',
    database: 'db_filmes',
    username: 'root',
    password: 'root'
});

export default mysql;*/