import User from '../models/user.model.js';

class UserRepository {
    async create(userData) {
        const newUser = new User(userData);
        return await newUser.save();
    }

    async findByEmail(email) {
        return await User.findOne({ email });
    }

    async findById(id) {
        return await User.findById(id).select('-password');
    }

    async findByVerificationToken(token) {
        return await User.findOne({ verificationToken: token });
    }

    async verifyUser(userId) {
        return await User.findByIdAndUpdate(
            userId,
            { verificado: true, verificationToken: null },
            { new: true }
        );
    }
}

export default new UserRepository();