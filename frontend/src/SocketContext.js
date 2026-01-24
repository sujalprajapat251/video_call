import React from "react";
import { createContext, useState, useRef, useEffect } from "react";
import { connect, io } from 'socket.io-client'
import Peer from 'simple-peer';
import { useNavigate } from "react-router-dom";

const SocketContext = createContext();

const socket = io('https://gsdq74p0-5000.inc1.devtunnels.ms');

const ContextProvider = ({ children }) => {
    const Navigate = useNavigate()
    const [stream, setStream] = useState(null);
    const [me, setMe] = useState(null)
    const [call, setCall] = useState("")
    const [callAccepted, setCallAccepted] = useState(false);
    const [callEnded, setCallEnded] = useState(false);
    const [name, setName] = useState("")

    const myVideo = useRef()
    const userVideo = useRef()
    const connectionRef = useRef()


    useEffect(() => {
        const getMedia = async () => {
            try {
                let currentStream;

                if (navigator.mediaDevices.getDisplayMedia) {
                    currentStream = await navigator.mediaDevices.getDisplayMedia({
                        video: true,
                        audio: true,
                    });
                } else {
                    currentStream = await navigator.mediaDevices.getUserMedia({
                        video: true,
                        audio: true,
                    });
                }

                setStream(currentStream);
                if (myVideo.current) {
                    myVideo.current.srcObject = currentStream;
                }
            } catch (err) {
                console.error("Media error:", err);
            }
        };

        getMedia();
        socket.on('me', (id) => setMe(id));
        socket.on('calluser', ({ from, name: callerName, signal }) => {
            console.log('data', from, name, signal);
            setCall({ isReceivedCall: true, from, name: callerName, signal })
        })

        socket.on('callEnded', () => {
            Navigate('/');
        });
    }, [])

    const answerCall = () => {
        setCallAccepted(true)

        const peer = new Peer({ initiator: false, trickle: false, stream });

        peer.on('signal', (data) => {
            socket.emit('answercall', { signal: data, to: call.from })
        })

        peer.on('stream', (currentStream) => {
            if (userVideo.current) {
                userVideo.current.srcObject = currentStream;
            }
        });

        peer.signal(call.signal)

        connectionRef.current = peer;
    }

    const callUser = (id) => {
        console.log('id to call', id)
        const peer = new Peer({ initiator: true, trickle: false, stream });

        peer.on('signal', (data) => {
            socket.emit('calluser', {
                userToCall: id,
                signalData: data,
                from: me,
                name
            });
        })

        peer.on('stream', (currentStream) => {
            if (userVideo.current) {
                userVideo.current.srcObject = currentStream;
            }
        })
        socket.on('callaccepted', (signal) => {
            setCallAccepted(true);
            peer.signal(signal)
        })
        connectionRef.current = peer;

    }

    const leaveCall = () => {
        setCallEnded(true);
        connectionRef.current?.destroy();
        socket.disconnect();
        Navigate('/');
    };

    return (
        <SocketContext.Provider value={{ call, callAccepted, myVideo, userVideo, stream, name, setName, callEnded, me, callUser, leaveCall, answerCall }}>
            {children}
        </SocketContext.Provider>
    )
}
export { ContextProvider, SocketContext };
