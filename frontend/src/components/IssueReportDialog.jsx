
import { useState } from 'react'

import Dialog from '@mui/material/Dialog'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Button from '@mui/material/Button'
import InputLabel from '@mui/material/InputLabel'
import FormLabel from '@mui/material/FormLabel'
import { FormControl, Input, Typography } from '@mui/material';

export default function IssueReportDialog({ isOpen, onClose }) {

    // Valid values for issueType: "compiler", "website", "other"
    const [issueType, setIssueType] = useState("compiler")
    const [email, setEmail] = useState("")
    const [issueDescription, setIssueDescription] = useState("")

    const [issueTypeHasError, setIssueTypeHasError] = useState(false)
    const [emailhasError, setEmailHasError] = useState(false)
    const [issueDescriptionHasError, setIssueDescriptionHasError] = useState(false)

    const [hasServerError, setHasServerError] = useState(false)

    function closeHandler() {
        // Reset state of dialog

        setHasServerError(false)

        setIssueTypeHasError(false)
        setEmailHasError(false)
        setIssueDescriptionHasError(false)

        setEmail("")
        setIssueDescription("")
        setIssueType("compiler")

        onClose()
    }

    function validateInputs() {
        // Validate email
        // Can be empty in case the user doesn't input an email
        // But if the field is non-empty it has to be a valid email

        let isEmailValid = false;

        if (email === "") {
            isEmailValid = true;
        } else {
            // Taken from https://www.geeksforgeeks.org/javascript/how-to-validate-email-address-using-regexp-in-javascript/
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

            isEmailValid = emailRegex.test(email)
        }

        // Validate issue type 
        // Has to be one of the following: "compiler", "website", or "other"

        let isIssueTypeValid = (issueType == "compiler" || issueType == "website" || issueType == "other");

        // Validate issue description
        // Just has to be non-empty

        let isIssueDescriptionValid = (issueDescription !== "");

        // Update form status with relevant error messages when appliciable
        setEmailHasError(!isEmailValid)
        setIssueTypeHasError(!isIssueTypeValid)
        setIssueDescriptionHasError(!isIssueDescriptionValid)

        return isEmailValid && isIssueTypeValid && isIssueDescriptionValid;
    }

    function submitIssueReport() {

        let isValid = validateInputs()

        if (!isValid) {
            return;
        }

        let requestBody = {
            type: issueType,
            description: issueDescription
        }

        if (email !== "") {
            requestBody.email = email;
        }

        fetch("/bugreport", {
            method: "POST",
            body: JSON.stringify(requestBody),
            headers: {
                "Content-type": "application/json"
            }
        })
        .then(response => response.json())
        .then(json => {
            setHasServerError(!json.success)
            console.log(json.success)

            if (!hasServerError) {
                // Close the modal only if all fields are valid
                // and submission has been processed successfully
                closeHandler()
            }
        })

    }

    function changeIssueType(event) {
        setIssueType(event.target.value)
    }

    function changeEmail(event) {
        setEmail(event.target.value)
    }

    function changeIssueDescription(event) {
        setIssueDescription(event.target.value)
    }

    return (
        <Dialog 
            open={isOpen} 
            onClose={closeHandler}
            maxWidth="md"
            fullWidth
            sx={{
                    backgroundColor: '#1e2a3a',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
            }}
        >
            <Box 
                sx={{
                    padding: 4,
                    backgroundColor: '#1e2a3a',
                    color: '#e0e0e0',
                    '& pre': {
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        borderRadius: 2,
                    },
                    '& a': {
                        color: '#90caf9',
                    },
                }}
            >
                <Typography
                 variant="h3"
                 align="center"
                 sx={{
                    my: 3,
                    fontWeight: "bold"
                 }}
                >
                    Report an issue
                </Typography>
                <Stack>
                    <Typography
                        align="center"
                    >
                        Encountered an issue in the compiler or the platform? Fill out the form and it will be fixed ASAP.
                        Optionally put your email to get notified when the issue is resolved.
                    </Typography>
                    <Box
                        sx={{
                            width: "100%"
                        }}
                    >
                        <FormControl
                            sx={{
                                width: "75%",
                                mx: "12.5%"
                            }}
                        >
                            <FormControl
                                margin="normal"
                            >
                                <FormLabel
                                    sx={{
                                        mb: 1
                                    }}
                                >
                                    Email (optional)
                                </FormLabel>
                                <TextField
                                    id="email-input"
                                    label="Email (optional)"
                                    onChange={changeEmail}
                                    error={emailhasError}
                                />
                            </FormControl>
                            <FormControl
                                margin="normal"
                            >
                                <FormLabel
                                    sx={{
                                        mb: 1
                                    }}
                                >
                                    Issue Type (required)
                                </FormLabel>
                                <Select
                                    id="issue-type-selector"
                                    value={issueType}
                                    onChange={changeIssueType}
                                    error={issueTypeHasError}
                                    required
                                >
                                    <MenuItem value="compiler">Compiler</MenuItem>
                                    <MenuItem value="website">Website</MenuItem>
                                    <MenuItem value="other">Other</MenuItem>
                                </Select>
                            </FormControl>
                            <FormControl
                                margin="normal"
                            >
                                <FormLabel
                                    sx={{
                                        mb: 1
                                    }}
                                >
                                    Issue Description (required)
                                </FormLabel>
                                <TextField
                                    id="report-description"
                                    label="Issue description (be detailed)"
                                    onChange={changeIssueDescription}
                                    error={issueDescriptionHasError}
                                    multiline
                                    minRows={8}
                                    maxRows={8}
                                    required
                                />
                            </FormControl>
                            <Button
                                onClick={submitIssueReport}
                                variant="contained" 
                                color="primary"
                                sx={{
                                    my: 1
                                }}
                            >
                                Submit
                            </Button>
                            <Typography
                                align="center"
                                sx={{
                                    visibility: hasServerError ? "visible" : "hidden"
                                }}
                            >
                                Sorry, there was an error processing your submission. Try again in a minute or two.
                            </Typography>
                        </FormControl>
                    </Box>
                </Stack>
            </Box>
        </Dialog>
    );
}