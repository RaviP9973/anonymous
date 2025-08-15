import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { success } from "zod";

export async function POST(request: Request) {
  await dbConnect();
  try {
    const { username, email, password } = await request.json();

    const existingUserByUsername = await UserModel.findOne({ username });
    if (existingUserByUsername) {
      return Response.json(
        {
          success: false,
          message: "User already exists",
        },
        {
          status: 409,
        }
      );
    }

    const existingUserByEmail = await UserModel.findOne({ email });

    const verificationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    if (existingUserByEmail) {
      if (existingUserByEmail.isVerified) {
        return Response.json(
          {
            success: false,
            message: "User already exists with this email",
          },
          {
            status: 409,
          }
        );
      } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.password = hashedPassword;

        existingUserByEmail.verificationCode = verificationCode;

        existingUserByEmail.verificationCodeExpires = new Date(
          Date.now() + 3600000
        ); // Set expiry to 1 hour from now
        await existingUserByEmail.save();
      }
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1); // Set expiry date to 1 hour from now
      // Generate a 6-digit OTP

      const newUser = await UserModel.create({
        username,
        email,
        password: hashedPassword,
        verificationCode: verificationCode,
        verificationCodeExpires: expiryDate,
        isVerified: false,
        isAcceptingMessages: true,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    const emailResponse = await sendVerificationEmail(
      email,
      username,
      verificationCode
    );

    if (emailResponse.success === false) {
      return Response.json(
        {
          success: false,
          message: emailResponse?.message,
        },
        {
          status: 500,
        }
      );
    }
    return Response.json(
      {
        success: true,
        message: "User registered successfully",
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Error registering user:", error);
    return Response.json(
      {
        success: false,
        message: "Error registering user",
      },
      {
        status: 500,
      }
    );
  }
}
