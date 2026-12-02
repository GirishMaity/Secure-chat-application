import {
  Box,
  Container,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useHistory } from "react-router-dom";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";

function Homepage() {
  const history = useHistory();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (user) history.push("/chats");
  }, [history]);

  return (
    <Flex className="auth-page" align="center" justify="center" w="100%">
      <Container maxW="6xl" centerContent>
        <Flex
          className="auth-layout"
          align="center"
          justify="space-between"
          w="100%"
        >
          <VStack className="brand-panel" align="flex-start" spacing={5}>
            <img src="logo.png" alt="Chat-Up logo" className="brand-logo" />
            <Box>
              <Text className="eyebrow">Secure MERN messaging</Text>
              <Text as="h1" className="brand-title">
                Chat-Up
              </Text>
              <Text className="brand-copy">
                A real-time chat workspace with private conversations, group
                rooms, and live typing presence.
              </Text>
            </Box>
            <Flex className="trust-row" wrap="wrap">
              <Text>Socket.IO</Text>
              <Text>JWT Auth</Text>
              <Text>MongoDB</Text>
            </Flex>
          </VStack>

          <Box className="auth-card">
            <Tabs isFitted variant="soft-rounded" colorScheme="teal">
              <TabList className="auth-tabs" mb="1em">
                <Tab>Login</Tab>
                <Tab>Sign Up</Tab>
              </TabList>
              <TabPanels>
                <TabPanel>
                  <Login />
                </TabPanel>
                <TabPanel>
                  <Signup />
                </TabPanel>
              </TabPanels>
            </Tabs>
          </Box>
        </Flex>
      </Container>
    </Flex>
  );
}

export default Homepage;
