
import {Typography, Dialog, DialogTitle, Box } from '@mui/material'
import Markdown from 'react-markdown'

import DialogInformation from "../assets/instructions.md?raw"

import 'github-markdown-css'

export default function InfoDialog({isOpen, onClose}) {

    function getDialogInformation() {
        return DialogInformation;
    }

    return (
        <Dialog 
            open={isOpen} 
            onClose={onClose}
            maxWidth="md"
            fullWidth
            sx={{
                    backgroundColor: '#1e2a3a',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
            }}
        >
            <Box 
                className="markdown-body" 
                sx={{
                    padding: 4,
                    backgroundColor: '#1e2a3a',
                    color: '#e0e0e0',
                    '& h1, & h2, & h3': {
                        color: '#90caf9',
                        borderBottomColor: 'rgba(144, 202, 249, 0.3)',
                    },
                    '& pre': {
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        borderRadius: 2,
                    },
                    '& a': {
                        color: '#90caf9',
                    },
                }}
            >
                <Markdown>{getDialogInformation()}</Markdown>
            </Box>
        </Dialog>
    );
}