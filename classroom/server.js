const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session");
const flash = require("connect-flash");
const path=require("path");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

const sessionOptions = {
    secret:"mysupersecretstring",
    resave:false,
    saveUninitialized:true,
};
// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));

// app.get("/",(req,res)=>{
//     res.send("Heyy,I am new root");
// });

// app.get("/getsignedcookie",(req,res)=>{
//     res.cookie("made-in","India",{signed:true});
//     res.send("Sent signed cookies");
// });

// app.get("/verify",(req,res)=>{
//     console.log(req.signedCookies);
//     res.send("Verified");
// });

// app.get("/getcookies",(req,res)=>{
//     res.cookie("greet","hello");
//     res.send("Sent  cookies");
// });

// app.get("/greet",(req,res)=>{
//     let {name = "unknown"} = req.cookies;
//     res.send(`Hii,${name}`);
// });


// app.use("/users",users);

// app.use("/posts",posts);


// app.use(session({
//   secret: 'keyboard cat',
//   resave: false,
//   saveUninitialized: true,
//   cookie: { secure: true }
// }))

app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next)=>{
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
});

app.get("/register",(req,res)=>{
    let {name = "anonymous"} = req.query;
    req.session.name = name;

    if(name==="anonymous"){
        req.flash("error","user not registered!");
    }else{
        req.flash("success","user registered succesfully");
    }
    res.redirect("/hello");
})

app.get("/hello",(req,res)=>{
    res.render("page.ejs",{name : req.session.name});
})

// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//     res.send(`You sent request ${req.session.count} times`);
// });
     

// app.get("/test",(req,res)=>{
//     res.send("testing successful");
// });



app.listen(3000, ()=>{
    console.log("Server is Listening to 3000");
})