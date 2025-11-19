


const nodemailer = require("nodemailer");

async function sendTrainerEmail(to, password) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "salimaka2014@gmail.com",  // Gmail hesabın
            pass: "phfm qlfk ofey xxei",     // Gmail App Password
        },
    });

    const mailOptions = {
        from: '"IronGym Admin" <salimaka2014@gmail.com>', // Buraya kendi mailini yaz
        to,
        subject: "Your Trainer Account Information",
        html: `
            <h2>Welcome to IronGym!</h2>
            <p>Your trainer account has been created.</p>
            <p><b>Email:</b> ${to}</p>
            <p><b>Password:</b> ${password}</p>
            <p>You can log in immediately from the app.</p>
        `,
    };

    await transporter.sendMail(mailOptions);
}

module.exports = sendTrainerEmail;
