import React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { Notifications } from './Notifications';
import { SocketContext } from '../SocketContext';
import { useContext, useEffect } from 'react';
import Button from '@mui/material/Button';

const Video = styled('video')(({ theme }) => ({
    width: '100%',
    height: '100%',
    objectFit: "cover",
    // [theme.breakpoints.down('sm')]: {
    //     width: '100%',
    // },
}));

const GridContainer = styled(Grid)(({ theme }) => ({
    justifyContent: 'center',
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
    },
    height: '100vh',
    maxHeight: '100vh',
    minHeight: '100vh'
}));

const StyledPaper = styled(Paper)({
    // padding: '10px',
    // border: '2px solid black',
    background: 'transparent',
    width: "100vw",
    height: '100vh',
    maxHeight: '100vh'
});
const MarginButton = styled(Button)({
    marginTop: 20,
});
export const VideoPlayer = () => {
    const { name, callAccepted, myVideo, userVideo, callEnded, stream, remoteStream, leaveCall, call } = useContext(SocketContext);

    useEffect(() => {
        if (myVideo.current && stream) {
            myVideo.current.srcObject = stream;
        }
    }, [stream, callAccepted, callEnded]);

    useEffect(() => {
        if (userVideo.current && remoteStream) {
            userVideo.current.srcObject = remoteStream;
        }
    }, [remoteStream, userVideo]);

    return (
        <GridContainer container>
            {stream && (
                <StyledPaper className='relative p-5'>
                    {/* <Grid item xs={12} md={6}> */}
                    {/* <Typography variant="h5" gutterBottom>{name || "Name"}</Typography> */}
                    <Video playsInline autoPlay muted={!(callAccepted && !callEnded)} ref={(callAccepted && !callEnded) ? userVideo : myVideo} className='rounded-lg' />
                    {
                        (callAccepted && !callEnded) && (
                            <div className='md:aspect-video  absolute md:w-[400px] w-[200px] z-10 md:bottom-6 bottom-20 right-6'>
                                {/* <Typography variant="h5" gutterBottom>{call.name || 'Name'}</Typography> */}
                                <Video playsInline muted autoPlay ref={myVideo} className='rounded-lg' />
                            </div>
                        )
                    }
                    {/* </Grid> */}
                    <Notifications />
                    {(callAccepted && !callEnded) && (
                        <button
                            onClick={leaveCall}
                            className='absolute z-10 w-[200px] bottom-6 bg-violet-700 text-white p-3 rounded-md left-[50%] transform -translate-x-[50%]'
                        >
                            End Meeting
                        </button>
                    )}
                </StyledPaper>
            )}

        </GridContainer>
    );
};


// import React from 'react';
// // import {Typography ,AppBar} from '@material-ui/core'
// import AppBar from '@mui/material/AppBar';
// import Typography from '@mui/material/Typography';
// import { makeStyles } from '@mui/styles';
// import { VideoPlayer } from './components/VideoPlayer';
// import { Options } from './components/Options';
// import { Notifications } from './components/Notifications';

// import { styled } from '@mui/material/styles';
// import Box from '@mui/material/Box';
// export const Wrapper = styled(Box)({
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   width: '100%',
// });

// export const StyledAppBar = styled(AppBar)(({ theme }) => ({
//   borderRadius: 15,
//   margin: '30px 100px',
//   display: 'flex',
//   flexDirection: 'row',
//   justifyContent: 'center',
//   alignItems: 'center',
//   width: '600px',
//   border: '2px solid black',

//   [theme.breakpoints.down('sm')]: {
//     width: '90%',
//   },
// }));

// function Main() {
//   return (
//     <Wrapper>
//       <StyledAppBar position='static' color="inherit">
//         <Typography variant='h2' align='center' className='text-red-100'>Video chat</Typography>
//       </StyledAppBar>
//       <VideoPlayer />
//       <Options>
//         <Notifications />
//       </Options>
//     </Wrapper>
//   );
// }

// export default Main;
