let conexion=require('../conect/db')

let {DataTypes}=require('sequelize')

let Rol=conexion.define('Rol',{
    id:{
        type:DataTypes.INTEGER,     
        primaryKey:true,            
        autoIncrement:true         
    },
    nombre:{
        type:DataTypes.STRING(50),  
        allowNull:true              
    }
},{
    tableName:'roles',              
    timestamps:false                
})


module.exports=Rol