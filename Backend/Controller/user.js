// it is user controller
import userModel from '../Model/user.js';

export const userRegister = async (req, res) => {
    try {
        // take data from req.body
        const {name} = req.body;
        // check if user already exists
        const userExists = await userModel.findOne({name});
        if(userExists){
            return res.status(400).json({message: 'User already exists'});
        }
        // create new user
        const user = await userModel.create({
            name,
        });
        // return response
        res.status(201).json({
            message: 'User registered successfully',
            user,
        });
    } catch (error) {
        console.error('Error in user registration:', error);
        res.status(500).json({message: 'Server error'});
    }
}