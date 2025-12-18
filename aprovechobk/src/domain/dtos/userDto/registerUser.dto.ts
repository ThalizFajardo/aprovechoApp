import { regularExp } from "../../../config";

export class RegisterUserDto {
  constructor(
   public name: string,
   public surname: string,
   public email: string,
   public password_hash: string,
   public phone: string,
   public district: string
  ) {}

  static create(object: { [key: string]: any }): [string?, RegisterUserDto?] {
    const { name, surname, email, password_hash, phone, district } = object;

    if (!name) ["⚠️ Missing name 🚫"];
    if (!surname) ["⚠️ Missing surname 🚫"];
    if (!email) ["⚠️ Missing email 🚫"];
    if (!password_hash) ["⚠️ Missing password 🚫"];
    if (!regularExp.password.test(password_hash))
      return [
        "⚠️ The password must be at least 10 characters long and include at least one uppercase letter, one lowercase letter, and one special character 🔒",
      ];
    if (!phone) ["⚠️ Missing phone 🚫"];
    if (!district) ["⚠️ Missing direccion 🚫"];

    return [
      undefined,
      new RegisterUserDto(name, surname, email, password_hash, phone, district),
    ];
  }
}
