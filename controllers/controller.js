"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
var appError_1 = require("../errors/appError");
var UserController = /** @class */ (function () {
    function UserController(userService) {
        var _this = this;
        this.userService = userService;
        this.getUsersPage = function (_req, res) { return __awaiter(_this, void 0, void 0, function () {
            var users, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.userService.getAllUsers()];
                    case 1:
                        users = _a.sent();
                        res.render("users", { users: users });
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        console.error("Error fetching users:", error_1);
                        res.status(500).render("error", {
                            message: "Failed to load users",
                            error: error_1 instanceof Error ? error_1.message : "Unknown error",
                        });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getAllUsers = function (_req, res) { return __awaiter(_this, void 0, void 0, function () {
            var users, response, error_2, statusCode, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.userService.getAllUsers()];
                    case 1:
                        users = _a.sent();
                        response = {
                            success: true,
                            data: users,
                            message: "Users retrieved successfully",
                        };
                        res.status(200).json(response);
                        return [3 /*break*/, 3];
                    case 2:
                        error_2 = _a.sent();
                        statusCode = error_2 instanceof appError_1.AppError ? error_2.statusCode : 500;
                        response = {
                            success: false,
                            message: error_2 instanceof Error ? error_2.message : "Failed to retrieve users",
                        };
                        res.status(statusCode).json(response);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.getUserById = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var idParam, id, user, response, error_3, statusCode, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
                        id = parseInt(idParam || "0", 10);
                        return [4 /*yield*/, this.userService.getUserById(id)];
                    case 1:
                        user = _a.sent();
                        response = {
                            success: true,
                            data: user,
                            message: "User retrieved successfully",
                        };
                        res.status(200).json(response);
                        return [3 /*break*/, 3];
                    case 2:
                        error_3 = _a.sent();
                        statusCode = error_3 instanceof appError_1.AppError ? error_3.statusCode : 500;
                        response = {
                            success: false,
                            message: error_3 instanceof Error ? error_3.message : "Failed to retrieve user",
                        };
                        res.status(statusCode).json(response);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.createUser = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var name_1, email, createRequest, user, response, error_4, statusCode, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        name_1 = Array.isArray(req.body.name) ? req.body.name[0] : req.body.name;
                        email = Array.isArray(req.body.email) ? req.body.email[0] : req.body.email;
                        createRequest = {
                            name: name_1 || "",
                            email: email || "",
                        };
                        return [4 /*yield*/, this.userService.createUser(createRequest)];
                    case 1:
                        user = _a.sent();
                        response = {
                            success: true,
                            data: user,
                            message: "User created successfully",
                        };
                        res.status(201).json(response);
                        return [3 /*break*/, 3];
                    case 2:
                        error_4 = _a.sent();
                        statusCode = error_4 instanceof appError_1.AppError ? error_4.statusCode : 500;
                        response = {
                            success: false,
                            message: error_4 instanceof Error ? error_4.message : "Failed to create user",
                        };
                        res.status(statusCode).json(response);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.createUserPage = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var name_2, email, createRequest, error_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        name_2 = Array.isArray(req.body.name) ? req.body.name[0] : req.body.name;
                        email = Array.isArray(req.body.email) ? req.body.email[0] : req.body.email;
                        createRequest = {
                            name: name_2 || "",
                            email: email || "",
                        };
                        return [4 /*yield*/, this.userService.createUser(createRequest)];
                    case 1:
                        _a.sent();
                        res.redirect("/");
                        return [3 /*break*/, 3];
                    case 2:
                        error_5 = _a.sent();
                        console.error("Error creating user:", error_5);
                        res.status(error_5 instanceof appError_1.AppError ? error_5.statusCode : 500).render("error", {
                            message: "Failed to create user",
                            error: error_5 instanceof Error ? error_5.message : "Unknown error",
                        });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.updateUser = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var idParam, id, name_3, email, updateRequest, user, response, error_6, statusCode, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
                        id = parseInt(idParam || "0", 10);
                        name_3 = req.body.name !== undefined ? (Array.isArray(req.body.name) ? req.body.name[0] : req.body.name) : undefined;
                        email = req.body.email !== undefined ? (Array.isArray(req.body.email) ? req.body.email[0] : req.body.email) : undefined;
                        updateRequest = {
                            name: name_3,
                            email: email,
                        };
                        return [4 /*yield*/, this.userService.updateUser(id, updateRequest)];
                    case 1:
                        user = _a.sent();
                        response = {
                            success: true,
                            data: user,
                            message: "User updated successfully",
                        };
                        res.status(200).json(response);
                        return [3 /*break*/, 3];
                    case 2:
                        error_6 = _a.sent();
                        statusCode = error_6 instanceof appError_1.AppError ? error_6.statusCode : 500;
                        response = {
                            success: false,
                            message: error_6 instanceof Error ? error_6.message : "Failed to update user",
                        };
                        res.status(statusCode).json(response);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        this.deleteUser = function (req, res) { return __awaiter(_this, void 0, void 0, function () {
            var idParam, id, response, error_7, statusCode, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
                        id = parseInt(idParam || "0", 10);
                        return [4 /*yield*/, this.userService.deleteUser(id)];
                    case 1:
                        _a.sent();
                        response = {
                            success: true,
                            data: { id: id },
                            message: "User deleted successfully",
                        };
                        res.status(200).json(response);
                        return [3 /*break*/, 3];
                    case 2:
                        error_7 = _a.sent();
                        statusCode = error_7 instanceof appError_1.AppError ? error_7.statusCode : 500;
                        response = {
                            success: false,
                            message: error_7 instanceof Error ? error_7.message : "Failed to delete user",
                        };
                        res.status(statusCode).json(response);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
    }
    return UserController;
}());
exports.UserController = UserController;
