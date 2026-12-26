const express = require("express"),
    path = require("path"),
    ejs = require("ejs"),
    CassandraDB = require("./config.js"),
    cassandraDB = new CassandraDB(),
    { v1: uuidv1 } = require("uuid"),
    bodyParser = require("body-parser");
 

   const {rateLimit} = require('express-rate-limit');

const app = express();

app.use(express.static(path.join(__dirname)));

app.use(bodyParser.urlencoded({ extended: !0 }));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: !0 }));
app.set("view engine", "ejs");




app.get("/", async (req, res) => {

    res.render("index_aynalem");
});


app.get("/home_aynalem", async (req, res) => {

    res.render("index_aynalem");
});

app.get("/portofolio_aynalem", async (req, res) => {

    res.render("portofolio_aynalem");
});


app.get("/about_us_aynalem", async (req, res) => {

    res.render("about_us_aynalem");
});

app.get("/contact_aynalem", async (req, res) => {

    res.render("contact_aynalem");
});

function cleanString(text_mixed) {

    let clean = text_mixed.toLowerCase();

    if (clean.includes("script")) {
        clean = text_mixed.replace("script", "INJ");
    }

    if (clean.includes("if")) {
        clean = text_mixed.replace("if", "COND");
    }

    if (clean.includes("<")) {
        clean = text_mixed.replace("<", "INJ_ST");
    }

    if (clean.includes(">")) {
        clean = text_mixed.replace(">", "INJ_FIN");
    }

    if (clean.includes(";")) {
        clean = text_mixed.replace(";", "SEMI_COLON");
    }

    if (clean.includes("select")) {
        clean = text_mixed.replace("select", "selecteaza_SQL_INJ");
    }

    if (clean.includes("insert")) {
        clean = text_mixed.replace("insert", "insereaza_SQL_INJ");
    }
    if (clean.includes("update")) {
        clean = text_mixed.replace("update", "schimba_SQL_INJ");
    }
    if (clean.includes("drop")) {
        clean = text_mixed.replace("drop", "sterge_SQL_INJ");
    }

    if (clean.includes("table")) {
        clean = text_mixed.replace("drop", "tabel_SQL_INJ");
    }
    if (clean.includes("delete")) {
        clean = text_mixed.replace("delete", "sterge_SQL_INJ");
    }

    clean = clean.replace("/;|,[|]|var|let|int|}|{|then/gi", "mal_code");
    return clean;
}


app.post("/contact_aynalem", async (req, res) => {

    let ctrl = uuidv1();
    let email = req.body.email_client;
    let phone = req.body.phone_client;
    let msg = cleanString(req.body.client_msg.trim());

    let date_msg = Date.now().toString();

    let insert_msg = `INSERT INTO aynalem.contact_messages(id, email, phone_number, message, date_msg) VALUES(?,?, ?,?,?);`;

    const params = [ctrl, email, phone, msg, date_msg];

    const result = await cassandraDB.insertMessage(insert_msg, params);
    console.log(result);
    if (result) {
        // res.json({ succes: true, mesaj: "Mesajul tău a fost salvat cu succes în baza de date!" });
        return res.redirect(303, `/succes?ctrl=${ctrl}`);

    } else {
        return res.status(403).render('services_error_aynalem', { ctrl: ctrl });
    }
});

app.get('/succes', (req, res) => {

    const ctrlUser = req.query.ctrl;
    res.render('services_aynalem', { ctrl: ctrlUser });
});
 
app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /

Sitemap: https://aynalem.ro`);
});

 

app.get('/sitemap.xml', (req, res) => {
    res.set('Content-Type', 'application/xml');
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://aynalem.ro</loc><priority>1.0</priority></url><url><loc>https://aynalem.ro/about_us</loc><priority>0.7</priority></url><url><loc>https://aynalem.ro/portofolio</loc><priority>0.9</priority></url><url><loc>https://aynalem.ro/contact</loc><priority>0.8</priority></url></urlset>`);
});

app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data:; script-src 'self' 'unsafe-inline'; connect-src 'self';"
  );
  next();
});


const contactFormLimiter = rateLimit({
    windowMs: 15 * 60 * 100,
    max: 5,
    message: "You sent too many messages. Please try another way to contact us.",
    standardHeaders: true,
    legacyHeaders: false
})

let port = 5000;
app.listen(port, contactFormLimiter, () => {
    console.log(`GenMai server is running at http://localhost:${port}`)
});