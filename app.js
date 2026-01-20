"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var path_1 = require("path");
var router_1 = require("./routes/router");
var app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path_1.default.join(__dirname, "../view"));
app.use("/", router_1.default);
app.get("/test", function (req, res) {
    res.render("users");
});
app.listen(3000, function () {
    console.log("Server running on http://localhost:3000");
});
