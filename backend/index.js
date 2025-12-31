
const express = require("express")
const body_parser = require("body-parser")
const fs = require("node:fs")
const path = require('path');
const subprocess = require("child_process")

const app = express()
const port = process.env.PORT || "3000"

app.use(body_parser.json())

app.listen(port, () => {
    console.log("Listening on port " + port)
})

app.use(express.static(path.resolve(__dirname, '../frontend/dist')));

app.post("/bugreport", async (req, res) => {
    
    // Validate that required parameters exist (issue type, description)

    const issueTypeExists = Object.hasOwn(req.body, "type")
    const issueDescriptionExists = Object.hasOwn(req.body, "description")

    if (!(issueTypeExists || issueDescriptionExists)) {
        res.sendStatus(400)
        return
    }

    // Validate data for email, issue type and description

    const issueType = req.body.type
    const description = req.body.description
    let email = ""

    const issueTypeValid = issueType == "compiler" || issueType == "website" || issueType == "other"
    const descriptionValid = description !== ""
    let emailValid = true;

    if (Object.hasOwn(req.body, "email")) {
        email = req.body.email

        // Taken from https://www.geeksforgeeks.org/javascript/how-to-validate-email-address-using-regexp-in-javascript/
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        emailValid = emailRegex.test(email)
    }

    if (!issueTypeValid || !descriptionValid || !emailValid) {
        res.sendStatus(400)
        return
    }

    res.send({success: true});
});

app.post("/run", (req, res) => {
    const decoded_data = req.body.code

    let response = {}

    fs.writeFile("tmp/input.c", decoded_data, err => {
        if (err) {
            console.error(err);
        } else {
            subprocess.exec("./run.sh ../tmp/input.c --compile-only", {cwd: "CWorkbench-compiler"}, (err, stdout, stderr) => {
                if (err) {
                    console.error("Error when compiling: ", err)
                    response.compilation_success = false
                    response.stderr = stdout;
                } else {
                    response.compilation_success = true
                }
            }).on("close", () => {
                if (response.compilation_success) {
                    subprocess.exec("./tmp/out", {cwd: "CWorkbench-compiler"}, (err, stdout, stderr) => {
                        response.stdout = stdout
                        response.stderr = stderr 
                    }).on("close", code => {
                        response.exit_code = code
                        res.send(response)
                    })
                } else {
                    res.send(response)
                }
            });
        }
    });
})

app.get('/*splat', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../frontend/dist', 'index.html'));
});