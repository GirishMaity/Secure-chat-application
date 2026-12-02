import { Box } from "@chakra-ui/react";
import { useState } from "react";
import ChatBox from "../components/Authentication/ChatBox";
import SideDrawer from "../components/Authentication/miscellaneous/SideDrawer";
import MyChats from "../components/Authentication/MyChats";
import { ChatState } from "../Context/ChatProvider";

const ChatPage = () => {
  const { user } = ChatState();
  const [fetchAgain, setFetchAgain] = useState(false);

  return (
    <div className="chat-page">
      {user && <SideDrawer />}
      <Box
        className="chat-shell"
        d="flex"
        justifyContent="space-between"
        w="100%"
        h="calc(100vh - 74px)"
        p={{ base: 3, md: 4 }}
      >
        {user && <MyChats fetchAgain={fetchAgain} />}
        {user && (
          <ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
        )}
      </Box>
    </div>
  );
};

export default ChatPage;
