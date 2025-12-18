import { RegisterUserDto } from "../../domain";
import { User } from "../../data";
import { CustomError } from "../../domain";

export class UserService {
  async register(userData: RegisterUserDto) {
    const user = new User();

    user.name = userData.name;
    user.surname = userData.surname;
    user.email = userData.email;
    user.password_hash = userData.password_hash;
    user.phone = userData.phone;
    user.district = userData.district;

    try {
      const dbuser = await user.save();

      return {
        id: dbuser.id,
        name: dbuser.name,
        surname: dbuser.surname,
        email: dbuser.email,
        password_hash: dbuser.password_hash,
        phone: dbuser.phone,
        district: dbuser.district,
      };
    } catch (error: any) {
      if ((error.code = "23505")) {
        throw CustomError.badRequest(
          `⚠️ User with email: ${userData.email} already exists 🚫`
        );
      }
      throw CustomError.internalServer("❌ Error while creating user ⚠️");
    }
  }
}
