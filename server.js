//import express from 'express';
const express = require("express");
const server = express();

//product page
 server.get("/page", (req, res) => {
     res.sendFile("./product.html", { root: __dirname });
 });

//mobile page
server.get("/mobile", (req, res) => {
    res.sendFile("./mobile.html", { root: __dirname });
});


//appliances page
server.get("/appliances", (req, res) => {
    res.sendFile("./appliances.html", { root: __dirname });
});

//clothes page
server.get("/clothes", (req, res) => {
    res.sendFile("./clothes.html", { root: __dirname });
});

server.get("/back", (req, res) => {
    res.sendFile("./product.html", { root: __dirname });
});
server.get("/addToCart", (req, res) => {
    res.sendFile("./cart.html", { root: __dirname });
});

server.listen(7000);

