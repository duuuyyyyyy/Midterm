//const express = require('express');
import express from 'express'; //Same thing
const __dirname = import.meta.dirname;

const app = express();
app.use(express.static('public'));

//Page Routes
app.get ('/', (req, res) => {
    res.sendFile(__dirname+'/pages/home.html');
});

app.get ('/studentForm',(req, res) => {
    res.sendFile(__dirname+'/pages/studentForm.html');
});

app.get ('/adminForm',(req, res) => {
    res.sendFile(__dirname+'/pages/adminForm.html');
});

// API Routes
// Student Form
app.get('/getstudentForm', (req, res) => {
    var response={
        firstName: req.query.firstName,
        lastName: req.query.lastName,
        studentId: req.query.id,
        section: req.query.section
    }

    console.log("Response is: ", response);
    res.end(`Received Data:${JSON.stringify(response)}`);
});
// Admin Form
app.get('/getadminForm', (req, res) => {
    var response={
        firstName: req.query.firstName,
        lastName: req.query.lastName,
        adminId: req.query.adminId,
        deprtment: req.query.department
    }

    console.log("Response is: ", response);
    res.end(`Received Data:${JSON.stringify(response)}`);
});


const server = app.listen(5000, () => {
    const host = server.address().address;
    const port = server.address().port;
    console.log(`Server running at http://${host}:${port}`); 
})