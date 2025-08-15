import { resend } from "@/lib/resend";
import { NextApiRequest, NextApiResponse } from "next";
import VerificationEmail from "../../emails/VerificationEmail";
import { ApiResponse } from "@/types/apiResponse";

export async function sendVerificationEmail(
  email: string,
  username: string,
  verificationCode: string
): Promise<ApiResponse> {
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Verify your email",
      react: VerificationEmail({ username, otp: verificationCode }),
    });


    return {
      success: true,
      message: "Verification email sent successfully",
    };
  } catch (error) {
    console.error(`Error in sending verification email: ${error}`);
    return {
      success: false,
      message: "Failed to send verification email",
      isAcceptingMessages: false,
      messages: []
    }
  }
}
