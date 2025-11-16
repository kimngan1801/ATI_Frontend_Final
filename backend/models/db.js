// Database connection helper
const mysql = require('mysql');
const config = require('../config');

// Tạo connection pool để xử lý nhiều requests
const pool = mysql.createPool({
    connectionLimit: 10,
    host: config.database.host,
    user: config.database.user,
    password: config.database.password,
    database: config.database.database
});

// Promise wrapper cho query
const query = (sql, params) => {
    return new Promise((resolve, reject) => {
        pool.query(sql, params, (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
};

module.exports = {
    pool,
    query
};
