import { DataTypes, INTEGER, Sequelize, STRING } from 'sequelize';
import sequelize from './connect.js';
import express from 'express';
 const app = express();


const Course = sequelize.define('courses', {
    id: {type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true},
    name: {
        type:DataTypes.STRING,
        allowNull: false
    },
    hours: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    is_active:{
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
     
});

async function createDbAndTables(){
    try{
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(3000);
    console.log("lissten on port 3000");
    }
    catch(error){
        console.log("Wrong connect");
        
    };
};

async function addCourse(name, hours, is_active = true) {
        
    const c1= await Course.create({name, hours, is_active});
    c1.save();
    console.log("Added course with id", c1.id);
    
}
async function getActiveCourses(){
     return await  Course.findAll({raw:true, where:{
        is_active:true
    }})
    
}
createDbAndTables()
// await addCourse('programing', 360, true)
console.log(await getActiveCourses());
// await addCourse("SQL Basics", 20, true);
// await addCourse("Python Intro", 30, true);
// await addCourse("Legacy System", 10, false);

const corses =await getActiveCourses();
console.log('Active courses');
console.log(corses);

corses.forEach(element => {
console.log(`id: ${element.id}, name: ${element.name} (${element.hours} hours, active = ${element.is_active})`);
    
});
app.close()