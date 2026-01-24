import React, { useContext, useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import { SocketContext } from '../SocketContext';

const Root = styled('form')({
  display: 'flex',
  flexDirection: 'column',
});

const GridContainer = styled(Grid)(({ theme }) => ({
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
  },
}));

const StyledContainer = styled(Container)(({ theme }) => ({
  width: '600px',
  margin: '35px 0',
  padding: 0,
  [theme.breakpoints.down('sm')]: {
    width: '80%',
  },
}));

const MarginButton = styled(Button)({
  marginTop: 20,
});

const PaddingGrid = styled(Grid)({
  padding: 20,
});

const StyledPaper = styled(Paper)({
  padding: '10px 20px',
  border: '2px solid black',
});

export const Options = ({ children }) => {
  const {
    me,
    callAccepted,
    name,
    setName,
    callEnded,
    leaveCall,
    callUser,
  } = useContext(SocketContext);

  const [idToCall, setIdToCall] = useState('');

  return (
    <StyledContainer>
      <StyledPaper elevation={10} >
      <Root noValidate autoComplete="off">
        <GridContainer container>
          <PaddingGrid item xs={12} md={6}>
            <Typography gutterBottom variant="h6">
              Account Info
            </Typography>

            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <CopyToClipboard text={me}>
              <MarginButton variant="contained" fullWidth>
                COPY YOUR ID
              </MarginButton>
            </CopyToClipboard>
          </PaddingGrid>

          <PaddingGrid item xs={12} md={6}>
            <Typography gutterBottom variant="h6">
              Make a Call
            </Typography>

            <TextField
              label="ID to Call"
              value={idToCall}
              onChange={(e) => setIdToCall(e.target.value)}
              fullWidth
            />

            {(callAccepted && !callEnded) ? (
              <MarginButton
                variant="contained"
                color="secondary"
                fullWidth
                onClick={leaveCall}
              >
                HANG UP
              </MarginButton>
            ) : (
              <MarginButton
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => callUser(idToCall)}
              >
                CALL
              </MarginButton>
            )}
          </PaddingGrid>
        </GridContainer>
      </Root>

      {children}
      </StyledPaper>

    </StyledContainer>
  );
};
