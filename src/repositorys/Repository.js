import Database from "../config/database.js";

export default class Repository{
    constructor(){
        console.log(new.target);  
        if (new.target == Repository)  {
            throw new Error("haaahhaaaa");
        }   
    }
    async save(content){

    }

    async update(id){

    }

    async find(id){

    }

    async findAll(){

    }
}