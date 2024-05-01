const nodemailer = require("nodemailer");
const sendEmail = async (options) => {
  //1) Create transaporter  (service that will send lika "gmail" ,"Mailgun" , "mialtrap" , "sendGrid")
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // Use `true` for port 465, `false` === 587 for all other ports
    auth: {
      user: "amstore403@gmail.com",
      pass: "tgxgfyezyecirpvs",
    },
  });
  //2) Define email options (  like form ,to,subject,message)
  const info = {
    from: '"AM-Store  👻" <andrewmelad108@gmail.com>', // sender address
    to: options.email, // list of receivers
    subject: options.subject, // Subject line
    text: options.message, // plain text body
    html: options.html, // html body
  };
  //3) Send email any user
  await transporter.sendMail(info);
};
module.exports = { sendEmail };
