import express from "express";
import { config } from "dotenv";
import nodemailer from "nodemailer";
import ejs from "ejs";
import fs from "fs";
config();

const PORT = process.env.PORT || 3000;

const app = express();



app.get("/", (req, res)=>{
    res.send("Hello Email Sender")
})

// send first email
async function sendEmail() {
    //Create a transporter object using the default SMTP transport

    let transporter = nodemailer.createTransport({
        service: 'gmail',
        secure: true, //enforcing secure connection
        auth: {
            user:'afterpaycashapp@gmail.com',
            pass:'iclxtftufydnjwhc'
        }
    });

    // Read the EJS template
    const templateString = fs.readFileSync('./email-template.ejs', { encoding: "utf-8", flag: 'r' });

    
    // function y(a, b){
    //     return a + b;
    // }   
    // console.log(y(2,3));



    // dynamic data
    
    
    //Render HTML string


    // Set up Email data
    let FROM = process.env.FROM;
    let TO = process.env.TO;
    let SUBJECT = process.env.SUBJECT;
    TO.split("||").map( async (addy)=>{
        let [to, cashTag, identifier ] = addy.split("-").map(data => data.trim());
        const data = {
            amountPaid: '$12,500',
            cashTag:  "",
            signupDate: new Date().toLocaleString(),
            identifier: "",
            cashAppUrlLogo: "",
            companyAddress: "Cash App Pay",
            year: new Date().getFullYear()
        };
        data.cashTag  = cashTag;
        data.identifier = `#${identifier}`;
        console.log(data);
        const html = ejs.render(templateString, data);

        let mailOptions = {
            from: `${FROM}`,
            to: to,
            subject: `${SUBJECT}`,
            html: html
        };
    
        // send email
        let info = await transporter.sendMail(mailOptions);
    
        console.log('Email Sent: %s', info.messageId);
    });
}

// execute the function

sendEmail().catch(console.error);

app.listen(PORT, async ()=>{
    console.log(`STEP TWO: Server running on ${PORT}`);
})




