import React, {useEffect} from 'react'
import { ZIM } from 'zego-zim-web';
import bg from './assets/bg.png'

function App() {

  const [zimInstance, setZimInstance] = React.useState(null);
  const [userInfo, setUserInfo] = React.useState(null);
  const [messageText, setMessageText] = React.useState('');
  const [messages, setMessages] = React.useState([]);
  const [selectedUser, setSelectedUser] = React.useState("shubham");
  const [isLogin, setIsLogin] = React.useState(false);
  const appID = 123456; // Replace with your actual App ID
  const tokenA = "create your own token";
  const tokenB = "create your own token";
  const messageEndRef = React.useRef(null);
  useEffect(() => {
    const instance = ZIM.create({appID});
    setZimInstance(instance);
    instance.on('error', function (zim, errorInfo) {
    console.log('error', errorInfo.code, errorInfo.message);
  });

    
    instance.on('connectionStateChanged', function (zim, { state, event}) {
    console.log('connectionStateChanged', state, event);
   
}); 


      instance.on('peerMessageReceived', function (zim, { messageList}) {
       setMessages(prev=>[...prev,...messageList]);
});


instance.on('tokenWillExpire', function (zim, { second }) {
    console.log('tokenWillExpire', second);
    // You can call the renewToken method to renew the token. 
    // To generate a new Token, refer to the Prerequisites.
    zim.renewToken(selectedUser === "shubham" ? tokenA : tokenB)
        .then(function(){
            console.log("Token Renewed successfully")
        })
        .catch(function(err){
           console.log(err)
        })
});

    return () => {
      instance.destroy();
    };

  }, [])
  
  useEffect(() => {
    if(messageEndRef.current){
      messageEndRef.current.scrollIntoView({ behavior: 'smooth' });

    }
  },[messages]);

  const handleLogin = () => { 
    const info = {userID: selectedUser, userName: selectedUser === "shubham" ? "shubham" : "rahul"};
    setUserInfo(info);
    const loginToken = selectedUser === "shubham" ? tokenA : tokenB;
    if(zimInstance) {
    zimInstance.login(info, loginToken)
    .then(function () {
      setIsLogin(true);
       console.log("Logged in successfully");
    })
    .catch(function (err) {
        console.log("Login failed", err);
    });
  } else{
    console.log("ZIM instance not ready");
  }
  };


  const handleSendMessage = () => {
     if(!isLogin) return;
     const toConversationID = selectedUser === "shubham" ? "rahul" : "shubham"; // Peer user's ID.
     const conversationType = 0; // Message type; One-to-one chat: 0, in-room chat: 1, group chat:2 
     const config = { 
    priority: 1, // Set priority for the message. 1: Low (by default). 2: Medium. 3: High.
};

  const messageTextObj = { type: 1, message: messageText };


  zimInstance.sendMessage(messageTextObj, toConversationID, conversationType, config)
    .then(function ({ message }) {
        setMessages(prev=>[...prev,message]);
    })
    .catch(function (err) {
        console.log(err);
    });
    setMessageText('');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  
  return (
    <div className='w-full h-[100vh] flex items-center flex-col' style={{backgroundImage:`url(${bg})`,backgroundSize:"100% 100%"}}>
      <h1 className='text-white font-bold text-[30px]'>Real Time Chat App</h1>
       {!isLogin?(
        <div className='w-[90%] max-w-[600px] h-[400px] overflow-auto p-[20px] backdrop-blur shadow-2x1 bg-[#00000020] mt-[30px] rounded-xl flex flex-col items-center justify-center gap-[30px] border-2  border-gray-700'>
         
         <h1 className='text-[30px] font-semibold text-white'>Select User</h1>
         <select className='px-[50px] rounded-xl py-[5px] bg-[#1f2525] text-white flext justify-start' onChange={(e)=>setSelectedUser(e.target.value)} value={selectedUser}>
          <option value="shubham">Shubham Pandey</option>
          <option value="rahul">Rahul Sukla</option>
         </select>

         <button className='p-[10px] bg-white font-semibold cursor-pointer text-black rounded-lg w-[100px]' onClick={handleLogin}>Login</button>
           
           
        </div>

       ): (<div className='w-[90%] max-w-[800px] h-[600px] overflow-auto p-[20px] backdrop-blur shadow-2x1 bg-[#00000020] mt-[30px] rounded-xl flex flex-col items-center gap-[30px] border-2  border-gray-700'> 

         <h2 className='text-white text-[20px]'>{userInfo.userName} <span className='text-gray-400'>Chatting with</span> {selectedUser=="shubham"?"rahul":"shubham"}</h2>
         <div className='w-full h-[1px] bg-gray-700'></div>
          <div className='rounded-2xl w-full p-[20px] flex flex-col gap-[10px] items-center h-[400px] overflow-auto'>
            {messages.map((msg,i)=>{
              const isOwnMsg = msg.senderUserID==userInfo.userID;
              return <div key={i} className={`w-full flex ${isOwnMsg?"justify-end":"justify-start"}`}>
                <div className={`px-[20px] py-[10px] shadow-lg ${isOwnMsg?"bg-[#0f1010] rounded-br-0 rounded-t-2xl rounded-bl-2xl":"bg-[#1c2124] rounded-bl-0 rounded-t-2xl rounded-br-2xl"} text-white`}>
                   <div>
                    {msg.message}
                   </div>
                   <div className='text-[13px] text-gray-400'>
                    {formatTime(msg.timestamp)}
                   </div>
                </div>

              </div>
            })}

            < div ref={messageEndRef}/>
            <div className='flex items-center justify-center w-full gap-[20px] h-[100px] fixed bottom-0 px-[20px]'>
              <input type="text" placeholder='message' className='rounded-2xl bg-gray-700 outline-none text-white px-[20px] py-[10px] placeholder-white w-full' onChange={(e)=>setMessageText(e.target.value)
              } value={messageText} />
              <button className='p-[10px] bg-white text-black rounded-2xl w-[100px] font-semibold' onClick={handleSendMessage}>
                Send
              </button>

            </div>
          </div>
       </div>)
      }

      </div>
  )
}

export default App