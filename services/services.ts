import {User} from "../models/model";
import {CreateUserRequest} from '../models/req';

export class UserService{
    private users:User[]=[];
    private id=1
    async createUser(req:CreateUserRequest):Promise<User>{
        return new Promise((resolve)=>{
            const user:User={
                id:this.id++,
                name:req.name,
                email:req.email       
                 }
         this.users.push(user)
         resolve(user)
        })
    }
    async getUsers():Promise<User[]>{
        return this.users;
    }
}