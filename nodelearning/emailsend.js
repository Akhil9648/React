var nodemailer=require('nodemailer')
var transporter=nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'akhilpandey494@gmail.com',
        pass:'guhe etgk lfxv daxh'
    }
});
var mailoptions={
    from:'akhilpandey494@gmail.com',
    to:'akhilpandey679@gmail.com',
    subject:'Test Email-Sent using node js',
    text:'Hello How are you?'
};
transporter.sendMail(mailoptions,
    function(error,info){
        if(error){
            console.log(error);
        }else{
            console.log('Email Sent:'+info.response);    
        }
    });
// We have to create app password from google