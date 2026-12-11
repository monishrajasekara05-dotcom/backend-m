import User from "../model/userModel.js";


//create user

export const create = async (req, res) => {
    try {
        const newUser = new User(req.body);
        const { email } = newUser;

        const userExits = await User.findOne({ email });
        if (userExits) {
            return res.status(400).json({ message: "User already exists" })
        }

        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get all users

export const getAllUsers = async (req, res) => {


    try {
        const usersData = await User.find();
        if (!usersData || usersData.length === 0) {
            return res.status(404).json({ message: "No users found" });
        }
        res.status(200).json(usersData);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


//get user by id

export const getUserById = async (req, res) => {

    try {
        const { id } = req.params.id;
        const userExists = await User.findById(id);
        if (!userExists) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(userExists);


    } catch (error) {
        res.status(500).json({ message: error.message });
    }

}


export const update = async (req, res) => {

    try {
        const { id } = req.params;
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true
        });
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json(updatedUser);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }


}


export const deleteUser = async (req, res) => {

    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}