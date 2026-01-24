import React, { useContext } from 'react'
import Button from '@mui/material/Button'

import { SocketContext } from '../SocketContext'
export const Notifications = () => {
  const {answerCall , call ,callAccepted } = useContext(SocketContext);
  return (
    <div>
      {(call.isReceivedCall && !callAccepted) && (
        <div style={{display:'flex',justifyContent:'center'}}>
          
          {/* <button  className=' absolute top-6 right-6 w-[200px]  bg-violet-700 text-white p-3 rounded-md' > */}
            <div key={call?.socketId} className=" absolute top-6 right-6 bg-white p-3 rounded shadow-lg flex items-center gap-3" onClick={answerCall}>
              <span className="font-bold">{call?.name || 'User'} wants to join</span>
              <button 
                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                // onClick={() => admitUser(req.socketId)}
              >
                Admit
              </button>
            </div>
          {/* </button> */}
        </div>
      )} 
    </div>
  )
}
