
import { Button, Stack, Grid, Typography, Dialog, DialogTitle } from '@mui/material';
import { useState } from 'react';

import MonacoEditor from '@monaco-editor/react';

import InfoDialog from './InfoDialog';
import IssueReportDialog from './IssueReportDialog';

export default function CodeEditor() {
    const [text, setText] = useState("// Write your C code here")
    const [stdout, setStdout] = useState("")
    const [stderr, setStderr] = useState("")
    const [exitCode, setExitCode] = useState("")

    const [infoDialogOpen, setInfoDialogOpen] = useState(false)
    const [issueDialogOpen, setIssueDialogOpen] = useState(false)

    function compileAndRun(code) {
        fetch("/run", {
            method: "POST",
            body: JSON.stringify({
                code: code
            }),
            headers: {
                "Content-type": "application/json"
            }
        })
        .then(response => response.json())
        .then(json => {
          setStdout(json.stdout)
          setStderr(json.stderr)
          setExitCode(json.exit_code)
        })
    }

    return (
        <Grid container spacing={3}>
          <Grid size={6}>
            <Stack spacing={1}>
              <Typography variant="h6" sx={{ color: '#90caf9', fontWeight: 600, mb: 1 }}>
                Code Editor
              </Typography>
              <MonacoEditor 
                height="500px"
                theme="vs-dark" 
                defaultLanguage="c" 
                defaultValue={text} 
                onChange={(value) => { setText(value) }}
                options={{
                  fontSize: 14,
                  lineNumbers: 'on',
                  roundedSelection: true,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </Stack>
          </Grid>
          <Grid size={6}>
            <Stack spacing={2}>
              <Typography variant="h6" sx={{ color: '#90caf9', fontWeight: 600 }}>
                Controls & Output
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button 
                  variant="contained" 
                  color="primary"
                  onClick={() => { setInfoDialogOpen(true) }}
                  sx={{ flex: 1 }}
                >
                  Info (Read me first!)
                </Button>
                <InfoDialog
                 isOpen={infoDialogOpen}
                 onClose={() => { setInfoDialogOpen(false) }}>
                </InfoDialog>
                <Button 
                  variant="contained" 
                  color="primary"
                  onClick={() => { compileAndRun(text) }}
                  sx={{ flex: 1 }}
                >
                  ▶ Run Code
                </Button>
              </Stack>
              <Stack 
                spacing={2} 
                sx={{ 
                  mt: 3,
                  p: 2.5,
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: 2,
                  border: '1px solid rgba(144, 202, 249, 0.2)',
                  minHeight: '420px'
                }}
              >
                <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>
                  Output
                </Typography>
                <Stack spacing={1.5}>
                  <Stack>
                    <Typography variant="subtitle2" sx={{ color: '#90caf9', fontWeight: 600 }}>
                      stdout:
                    </Typography>
                    <Typography 
                      component="pre" 
                      sx={{ 
                        fontFamily: 'monospace', 
                        fontSize: '0.9rem',
                        color: '#a5d6a7',
                        whiteSpace: 'pre-wrap',
                        wordWrap: 'break-word',
                        mt: 0.5,
                        p: 1.5,
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        borderRadius: 1,
                        minHeight: '60px'
                      }}
                    >
                      {stdout || '(no output)'}
                    </Typography>
                  </Stack>
                  <Stack>
                    <Typography variant="subtitle2" sx={{ color: '#90caf9', fontWeight: 600 }}>
                      stderr:
                    </Typography>
                    <Typography 
                      component="pre" 
                      sx={{ 
                        fontFamily: 'monospace', 
                        fontSize: '0.9rem',
                        color: '#ef5350',
                        whiteSpace: 'pre-wrap',
                        wordWrap: 'break-word',
                        mt: 0.5,
                        p: 1.5,
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        borderRadius: 1,
                        minHeight: '60px'
                      }}
                    >
                      {stderr || '(no errors)'}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="subtitle2" sx={{ color: '#90caf9', fontWeight: 600 }}>
                      Exit Code:
                    </Typography>
                    <Typography 
                      sx={{ 
                        fontSize: '0.95rem',
                        px: 2,
                        py: 0.5,
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        borderRadius: 1
                      }}
                    >
                      {exitCode !== "" ? exitCode : '-'}
                    </Typography>
                  </Stack>
                  <Stack>
                    <Button 
                      variant="contained" 
                      color="primary"
                      sx={{ flex: 1 }}
                      onClick={() => { setIssueDialogOpen(true) }}
                    >
                      Report an issue
                    </Button>
                    <IssueReportDialog
                      isOpen={issueDialogOpen}
                      onClose={() => { setIssueDialogOpen(false) }}
                    >
                    </IssueReportDialog>
                  </Stack>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
    );
}