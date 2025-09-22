
import userModel from "../models/user.model.js";
 
export const createUser = async ({ name, email, password, confirmPassword }) => {
  if (!email || !password) {
    throw new Error("Email and password are required");
    }
    if (password !== confirmPassword) {
      throw new Error("password and confirm password are not same");
    }

  const hashedPassword = await userModel.hashPassword(password);

    const user = await userModel.create({
      name,
    email,
      password: hashedPassword,
    
  });

  return user;
};

export const getAllUsers = async ({ userId }) => {
  if (!userId) {
    throw new Error('userId is mandatory');
  }

  const users = await userModel.find({
    _id: { $ne: userId }
  });
  return users;
}