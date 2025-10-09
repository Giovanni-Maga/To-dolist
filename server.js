import sqlite3 from "sqlite3";
import { open } from "squlite";
import express from "express";

const app: express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public/')); // Servearquivos estáticos (HTML, CSS, 3S)

//SQlite database initialization
let db;

async function initDB() {
    db = await open({
        filename: './banco.db',
        driver: sqlite3.Database,
    });
}
