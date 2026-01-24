import React, { useContext, useState } from 'react';
// import {Typography ,AppBar} from '@material-ui/core'
import './App.css'
import { SocketContext } from './SocketContext';
import CopyToClipboard from 'react-copy-to-clipboard';
import { useNavigate } from 'react-router-dom';
const link = 'https://gsdq74p0-3000.inc1.devtunnels.ms/'
function Main() {
  const {
    me,
    // callAccepted,
    name,
    setName,
    callUser
    // callEnded,
    // leaveCall,
    // callUser,
  } = useContext(SocketContext);
  const [error, setError] = useState("");
  const navigate = useNavigate()

  const meetingPath = `/meeting/${me}`;
  const meetingLink = `${window.location.origin}${meetingPath}`;

  const handleGetLink = (me) => {
    if (!name.trim()) {
      setError("Please enter a Metting name first");
      return;
    }
    setError("");
    navigate(meetingPath);
  };

  const [path, setPath] = useState('');
  const joinMeeting = () => {
    if (!path.trim()) {
      setError("Paste Meeting Link");
      return;
    }
    console.log('link', path.split('meeting/')[1])
    if (path.split('meeting/')[1]) {
      callUser(path.split('meeting/')[1])
    }
    navigate(path);
  }
  return (
    <div className="min-h-screen bg-black flex flex-col  w-full h-full items-center">
      <h1 className=" text-white text-center text-3xl font-bold capitalize p-4">
        Video chat
      </h1>
      <div className='flex-1 flex justify-center items-center'>
        <div className="sp_container m-auto sm:w-[400px] w-[98%]">
          <div className="box">
            <span className="title">Login Detail</span>
            <div className='p-3'>
              <strong>Meeting Name</strong>
              <input className='text-white bg-transparent border border-[rgba(255,255,255,0.222)] w-full rounded-md p-2 capitalize mb-3' label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}></input>
              {error && (
                <p className="text-red-400 !text-xs mt-1">{error}</p>
              )}
              <CopyToClipboard text={link + 'meeting/' + me} >
                <p className='text-right p-1 !text-xs cursor-pointer' onClick={() => handleGetLink(me)}>GetLink</p>
              </CopyToClipboard>
              <strong>Link </strong>
              <input className='text-white bg-transparent border border-[rgba(255,255,255,0.222)] w-full rounded-md p-2 capitalize mb-3' label="Name"
                value={path} onChange={(e) => setPath(e.target.value)}></input>
              <button className='bg-white text-black w-full mt-4 p-2 rounded-md shadow-md' onClick={() => joinMeeting(path)}>JOIN</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
