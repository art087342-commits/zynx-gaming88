
const express = require('express');
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req,res)=>{
    res.send(`
    <html>
    <head>
        <title>ZYNX Gaming</title>
        <style>
        body{background:#0f0f14;color:white;font-family:Arial;text-align:center;padding-top:100px}
        h1{color:#6C5CFF}
        </style>
    </head>
    <body>
        <h1>ZYNX Gaming Marketplace</h1>
        <p>Your server is running successfully.</p>
        <p>Admin panel: /admin</p>
    </body>
    </html>
    `);
});

app.get('/admin', (req,res)=>{
    res.send(`
    <html>
    <head>
    <title>Admin</title>
    </head>
    <body style="font-family:Arial;text-align:center;padding-top:100px">
    <h2>Admin Panel</h2>
    <p>username: admin</p>
    <p>password: admin123</p>
    </body>
    </html>
    `);
});

const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log("ZYNX server running on port " + port);
});
