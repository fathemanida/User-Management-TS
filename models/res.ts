import {User} from '../models/model';
export interface UserResponse{
    success:boolean;
    data?:User|User[];
    messeege?:string;
}