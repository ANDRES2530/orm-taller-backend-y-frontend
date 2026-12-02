let conexion=require('../conect/db')

let {DataTypes}=require('sequelize')
let Usuario=conexion.define('Usuario',{
    id:{
        type:DataTypes.INTEGER,     
        primaryKey:true,            
        autoIncrement:true          
    },
    nombre:{
        type:DataTypes.STRING(50),  
        allowNull:true              
    },
    correo:{
        type:DataTypes.STRING(50), 
        allowNull:true,             
        unique:true                 
    },
    contrasena:{
        type:DataTypes.STRING(50), 
        allowNull:false             
    },
    id_rol:{
        type:DataTypes.INTEGER,     
        allowNull:false             
    }
},{
    tableName:'usuarios',
    timestamps:false
})

module.exports=Usuario