import { Resend } from "resend";

const resend = new Resend("re_BtABEfMA_HryiG3RVetijm32QRm1AoG63");

export const sendEmail = async (req, res) => {
  try {
    const response = await resend.emails.send({
  from: 'onboarding@resend.dev',
  to: 'manojkumar200408@gmail.com',
  subject: 'Hello World',
  html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
});

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
      data: response,
    });

  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send email",
      error: error.message,
    });
  }
};
// console.log("RESEND KEY:", process.env.RESEND_API_KEY);