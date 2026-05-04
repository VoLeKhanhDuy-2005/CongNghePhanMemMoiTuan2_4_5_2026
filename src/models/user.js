'use strict';
const {
    Model
} = require('sequelize');
module.exports =(sequelize, DataTypes) =>{
    class User extends Model{
        static associate(models){

        }
    }
    User.init({
        email: DataTypes.STRING,
        password: DataTypes.STRING,
        firstname: DataTypes.STRING,
        lastname: DataTypes.STRING,
        address: DataTypes.STRING,
        phoneNumber: DataTypes.STRING,
        gender: DataTypes.BOOLEAN,
        image: DataTypes.STRING,
        roleId: DataTypes.STRING,
        positionId: DataTypes.STRING
    }, {
        sequelize,
        modelName: 'User',
    });
    return User;
};