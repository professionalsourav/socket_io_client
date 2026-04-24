import React, { useEffect, useState } from 'react'
import axios from "axios"
import { ChatState } from '../Context/ChatProvider'

import { Box } from '@chakra-ui/react';
import SideDrawer from '../components/miscellaneouse/SideDrawer';
import MyChat from '../components/MyChat';
import ChatBox from '../components/ChatBox';

const Chat = () => {

  const { user } = ChatState();
  const [fetchAgain, setFetchAgain] = useState(false); 



  return (
    <div style={{ width: "100%" }}>
      {user && <SideDrawer />}

      <Box
        display="flex"
        justifyContent="space-between"
        w="100%"
        h="91.5vh"
        p="10px"
      >
        {user && (
          <MyChat fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
        )}
        {user && (
          <ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
        )}
      </Box>
    </div>
  );
}

export default Chat