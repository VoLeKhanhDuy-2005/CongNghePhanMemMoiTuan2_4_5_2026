import bcrypt from 'bcryptjs'; //import thư viện bcryptjs
import db from '../models/index'; //import database
import { where } from 'sequelize';
const salt = bcrypt.genSaltSync(10); // thuật toán hash password
let createNewUser = async (data) => { //hàm tạo user với tham số data
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
        try {
            let hashPasswordFromBcrypt = await hashUserPassword(data.password)
            await db.User.create({
                email: data.email,
                password: hashPasswordFromBcrypt,
                firstname: data.firstname,
                lastname: data.lastname,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId
            })
            resolve('OK create a new user successfull');
            // console.log('data from service');
            // console.log(data) //log dữ liệu từ biến data
            // console.log(hashPasswordFromBcrypt);
        } catch (e) {
            reject(e)
        }
    })
}

let hashUserPassword = (password) => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
        try {
            let hashPassword = await bcrypt.hashSync("B4c0/\/ ", salt);
            resolve(hashPassword);
        } catch (e) {
            reject(e);
        }
    })
}

//lấy tất cả findAll CRUD
let getAllUser = () => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
        try {
            let users = db.User.findAll({
                raw: true, //hiển dữ liệu gốc
            });
            resolve(users); //hàm trả về kết quả
        } catch (e) {
            reject(e)
        }
    })
}

//lấy findOne CRUD
let getUserInfoById = (userId) => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
        try {
            let user = await db.User.findOne({
                where: {id:userId}, //query điều kiện cho tham số
                raw:true
            });
            if(user){
                resolve(user); //hàm trả về kết quả
            }else{
                resolve([]); //hàm trả về kết quả rỗng
            }

        } catch (e) {
            reject(e)
        }
    })
}

//hàm put CRUD
let updateUser = (data) => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
        try {
            console.log('Update data received:', data);
            let user = await db.User.findOne({
                where: { id: data.id } //query điều kiện cho tham số
            });
            console.log('User found:', user ? user.dataValues : 'No user found');
            if (user) {
                user.firstname = data.firstname;
                user.lastname = data.lastname;
                user.address = data.address;
                console.log('Updated user data before save:', { firstname: user.firstname, lastname: user.lastname, address: user.address });
                await user.save();
                console.log('User saved successfully');
                
                // Verify the update by fetching again
                let updatedUser = await db.User.findOne({ where: { id: data.id } });
                console.log('User after update:', updatedUser ? updatedUser.dataValues : 'No user found');
                
                //lấy danh sách user
                let allusers = await db.User.findAll();
                resolve(allusers);
            } else {
                console.log('No user found with id:', data.id);
                resolve(); //hàm trả về kết quả rỗng
            }
        } catch (e) {
            console.error('Error in updateUser:', e);
            reject(e)
        }
    })
}

//hàm xóa user
let deleteUserById = (userId) => {
    return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất đồng bộ
        try {
            let user = await db.User.findOne({
                where: { id : userId }
            })
            if(user){
                user.destroy();
            }
            resolve(); //là return
        } catch (e) {
            reject(e);
        }
    })

}
module.exports = { //xuất hàm ra bên ngoài
    createNewUser: createNewUser,
    getAllUser: getAllUser,
    getUserInfoById: getUserInfoById,
    updateUser: updateUser,
    deleteUserById: deleteUserById
}