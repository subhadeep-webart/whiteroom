import dbConnect from "@/lib/mongodb";
import { error, success } from "@/lib/responseHandler";
import User from "@/model/userModel";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    await dbConnect();
    const { email, password } = await req.json();
    const user = await User.findOne({ email }).lean();
    if (!user) {
      return error("User not found");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return error("Oops! That password doesn’t match.");
    }
    delete user.password;
    return success("login successfully", user);
  } catch (err) {
    return error({ error: err.message });
  }
}
