const nodemailer = require("nodemailer");

async function sendTrainerEmail(to, password) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        from: `"IronGym Admin" <${process.env.EMAIL_USER}>`,
        to,
        subject: "Your Trainer Account Information",
        html: `
            <h2>Welcome to IronGym!</h2>
            <p>Your trainer account has been created.</p>
            <p><b>Email:</b> ${to}</p>
            <p><b>Password:</b> ${password}</p>
            <p>You can log in immediately from the app.</p>
            </br>
            <span style="text-align:center">AKA SOFTWARE</span>
        `,
    };

    await transporter.sendMail(mailOptions);
}

module.exports = sendTrainerEmail;
