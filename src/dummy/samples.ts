//Initial implementation

// // import axios from 'axios';
// import React, {useState, useCallback, useEffect, useRef} from 'react';
// import {
//   ActivityIndicator,
//   StyleSheet,
//   View,
//   Text,
//   TouchableOpacity,
// } from 'react-native';
// import {GiftedChat, IMessage} from 'react-native-gifted-chat';
// // const chatbotResponses = {
// //   greetings: [
// //     'Hello! How can I help you today?',
// //     'Hi there! Nice to meet you!',
// //     'Hey! What can I do for you?',
// //     'Greetings! How are you doing?',
// //   ],
// //   help: [
// //     'I can help you with basic questions and chat with you!',
// //     "I'm here to assist you. What would you like to know?",
// //     'Feel free to ask me anything!',
// //   ],
// //   weather: [
// //     "I can't check the weather right now, but I hope it's nice where you are!",
// //     'The weather is always sunny in our chat! ☀️',
// //     "I'd love to know about the weather too!",
// //   ],
// //   time: [
// //     `The current time is ${new Date().toLocaleTimeString()}`,
// //     `It's ${new Date().toLocaleTimeString()} right now!`,
// //     `Time flies! It's currently ${new Date().toLocaleTimeString()}`,
// //   ],
// //   default: [
// //     "That's interesting! Tell me more.",
// //     "I'm not sure I understand. Could you rephrase that?",
// //     'Interesting point! What else would you like to discuss?',
// //     "I'm still learning. Could you try asking something else?",
// //   ],
// // };

// // const getRandomResponse = (responses: string[]): string => {
// //   console.log(Math.floor(Math.random() * responses.length), 'number');
// //   return responses[Math.floor(Math.random() * responses.length)];
// // };

// // const getBotResponse = (userMessage: string): string => {
// //   const message = userMessage.toLowerCase();

// //   if (
// //     message.includes('hello') ||
// //     message.includes('hi') ||
// //     message.includes('hey')
// //   ) {
// //     return getRandomResponse(chatbotResponses.greetings);
// //   }

// //   if (message.includes('help') || message.includes('what can you do')) {
// //     return getRandomResponse(chatbotResponses.help);
// //   }

// //   if (message.includes('weather')) {
// //     return getRandomResponse(chatbotResponses.weather);
// //   }

// //   if (message.includes('time') || message.includes('what time')) {
// //     return getRandomResponse(chatbotResponses.time);
// //   }

// //   if (message.includes('how are you')) {
// //     return "I'm doing great, thanks for asking! How about you?";
// //   }

// //   if (message.includes('bye') || message.includes('goodbye')) {
// //     return 'Goodbye! It was nice chatting with you! 👋';
// //   }

// //   if (message.includes('thank')) {
// //     return "You're welcome! I'm happy to help! 😊";
// //   }

// //   return getRandomResponse(chatbotResponses.default);
// // };

// export const ChatBot = () => {
//   const [messages, setMessages] = useState<IMessage[]>([]);
//   const [isStreaming, setIsStreaming] = useState(false);
//   const [currentStreamingMessage, setCurrentStreamingMessage] =
//     useState<string>('');

//   // Parse streaming data from SSE format
//   const parseStreamingData = (streamData: string) => {
//     const lines = streamData.split('\n');
//     const parsedData: any[] = [];

//     for (const line of lines) {
//       if (line.startsWith('data: ')) {
//         const dataContent = line.substring(6); // Remove 'data: ' prefix

//         if (dataContent === '[DONE]') {
//           parsedData.push({type: 'done'});
//         } else {
//           try {
//             const parsed = JSON.parse(dataContent);
//             parsedData.push(parsed);
//           } catch (error) {
//             console.warn('Failed to parse data line:', dataContent);
//           }
//         }
//       }
//     }

//     return parsedData;
//   };

//   // Process streaming data and update messages
//   const processStreamingData = useCallback((streamData: string) => {
//     const parsedData = parseStreamingData(streamData);
//     let fullText = '';

//     for (const item of parsedData) {
//       if (item.type === 'text-delta') {
//         fullText += item.text;
//       } else if (item.type === 'completion') {
//         // Handle completion data if needed
//         console.log('Completion data:', item);
//       } else if (item.type === 'done') {
//         // Streaming is complete
//         setIsStreaming(false);

//         // Add the complete message to the chat
//         const botMessage: IMessage = {
//           _id: Math.round(Math.random() * 1000000),
//           text: fullText,
//           createdAt: new Date(),
//           user: {
//             _id: 2,
//             name: 'AI Assistant',
//             avatar: 'https://placeimg.com/140/140/tech',
//           },
//         };

//         setMessages(prev => GiftedChat.append(prev, [botMessage]));
//         setCurrentStreamingMessage('');
//         return;
//       }
//     }

//     // Update the current streaming message
//     setCurrentStreamingMessage(fullText);
//   }, []);

//   // Example streaming data (you can replace this with actual API call)
//   const exampleStreamingData = `data: {"type":"text-delta","text":"Got"}
// data: {"type":"text-delta","text":" it"}
// data: {"type":"text-delta","text":"!"}
// data: {"type":"text-delta","text":" I'll"}
// data: {"type":"text-delta","text":" make"}
// data: {"type":"text-delta","text":" sure"}
// data: {"type":"text-delta","text":" to"}
// data: {"type":"text-delta","text":" provide"}
// data: {"type":"text-delta","text":" suggestions"}
// data: {"type":"text-delta","text":" directly"}
// data: {"type":"text-delta","text":" next"}
// data: {"type":"text-delta","text":" time"}
// data: {"type":"text-delta","text":" without"}
// data: {"type":"text-delta","text":" asking"}
// data: {"type":"text-delta","text":" for"}
// data: {"type":"text-delta","text":" selections"}
// data: {"type":"text-delta","text":"."}
// data: {"type":"text-delta","text":" If"}
// data: {"type":"text-delta","text":" you"}
// data: {"type":"text-delta","text":" need"}
// data: {"type":"text-delta","text":" any"}
// data: {"type":"text-delta","text":" further"}
// data: {"type":"text-delta","text":" assistance"}
// data: {"type":"text-delta","text":" or"}
// data: {"type":"text-delta","text":" have"}
// data: {"type":"text-delta","text":" more"}
// data: {"type":"text-delta","text":" tasks"}
// data: {"type":"text-delta","text":","}
// data: {"type":"text-delta","text":" just"}
// data: {"type":"text-delta","text":" let"}
// data: {"type":"text-delta","text":" me"}
// data: {"type":"text-delta","text":" know"}
// data: {"type":"text-delta","text":"."}
// data: {"type":"text-delta","text":" Thank"}
// data: {"type":"text-delta","text":" you"}
// data: {"type":"text-delta","text":"!"}
// data: {"type":"completion","conversationId":"conv_1759989900506_bx5krk43p","isNewConversation":false,"tokenUsage":{"promptTokens":6379,"completionTokens":38,"totalTokens":6417}}
// data: [DONE]`;

//   useEffect(() => {
//     setMessages([
//       {
//         _id: 1,
//         text: "Hello! I'm your AI assistant. How can I help you today? 🤖",
//         createdAt: new Date(),
//         user: {
//           _id: 2,
//           name: 'AI Assistant',
//           avatar: 'https://placeimg.com/140/140/tech',
//         },
//         image:
//           'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
//         // quickReplies: {
//         //   type: 'checkbox', // or 'radio',
//         //   values: [
//         //     {
//         //       title: 'Yes, let me show you with a picture!',
//         //       value: 'yes_picture',
//         //     },
//         //     {
//         //       title: 'Nope. What?',
//         //       value: 'no',
//         //     },
//         //   ],
//         // },
//       },
//     ]);
//   }, []);

//   //   const onSend = useCallback((newMessages: IMessage[] = []) => {
//   //     setMessages(previousMessages =>
//   //       GiftedChat.append(previousMessages, newMessages),
//   //     );

//   //     setTimeout(() => {
//   //       const userMessage = newMessages[0]?.text || '';
//   //       const botResponse = getBotResponse(userMessage);
//   //       console.log(Math.round(Math.random() * 1000000), 'id ');                           // custom message code for bot
//   //       const botMessage: IMessage = {
//   //         _id: Math.round(Math.random() * 1000000),
//   //         text: botResponse,
//   //         createdAt: new Date(),
//   //         user: {
//   //           _id: 2,
//   //           name: 'AI Assistant',
//   //           avatar: 'https://placeimg.com/140/140/tech',
//   //         },
//   //         // quickReplies: {
//   //         //   type: 'checkbox', // or 'radio',
//   //         //   values: [
//   //         //     {
//   //         //       title: 'Yes, let me show you with a picture!',
//   //         //       value: 'yes_picture',
//   //         //     },
//   //         //     {
//   //         //       title: 'Nope. What?',
//   //         //       value: 'no',
//   //         //     },
//   //         //   ],
//   //         // },
//   //       };
//   //       setMessages(previousMessages =>
//   //         GiftedChat.append(previousMessages, [botMessage]),
//   //       );
//   //     }, 1000);
//   //   }, []);

//   //   const onSend = useCallback(async (newMessages: IMessage[] = []) => {                        // Rasa bot logic
//   //     setMessages(previousMessages =>
//   //       GiftedChat.append(previousMessages, newMessages),
//   //     );

//   //     const userMessage = newMessages[0].text;

//   //     try {
//   //       const response = await axios.post(
//   //         'http://127.0.0.1:5005/webhooks/rest/webhook',
//   //         {
//   //           sender: 'user123',
//   //           message: userMessage,
//   //         },
//   //       );
//   //       console.log(response.data, 'response');

//   //       const rasaMessages: IMessage[] = response.data.map(
//   //         (rasaMsg: any, index: number) => ({
//   //           _id: `${Date.now()}-${index}`,
//   //           text: rasaMsg.text || '[Unsupported response]',
//   //           createdAt: new Date(),
//   //           image: rasaMsg.image,
//   //           user: {
//   //             _id: 2,
//   //             name: 'RasaBot',
//   //           },
//   //         }),
//   //       );

//   //       setMessages(previousMessages =>
//   //         GiftedChat.append(previousMessages, rasaMessages),
//   //       );
//   //     } catch (error) {
//   //       console.error('Error connecting to Rasa:', error);
//   //     }
//   //   }, []);

//   // const onSend = useCallback(async (newMessages: IMessage[] = []) => {
//   //   // const userMessage = newMessages[0];
//   //   setMessages(prev => GiftedChat.append(prev, newMessages));

//   //   try {
//   //     console.log(newMessages, 'newMessages');
//   //     const response = await axios.post(
//   //       'https://openrouter.ai/api/v1/chat/completions',
//   //       {
//   //         model: 'meta-llama/llama-3.3-70b-instruct:free', // Change to any OpenRouter-supported model
//   //         messages: [{role: 'user', content: newMessages[0].text}],
//   //       },
//   //       {
//   //         headers: {
//   //           Authorization:
//   //             'Bearer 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', // 🛑 Replace this with your real key
//   //           'HTTP-Referer': 'https://mychatbot.com', // 🛑 Replace with real-looking domain
//   //           'Content-Type': 'application/json',
//   //         },
//   //       },
//   //     );
//   //     console.log(response.data.choices[0], 'response');

//   //     const botReply = response.data.choices?.[0]?.message?.content;

//   //     if (botReply) {
//   //       const botMessage: IMessage = {
//   //         _id: Math.round(Math.random() * 1000000),
//   //         text: botReply,
//   //         createdAt: new Date(),
//   //         user: {
//   //           _id: 2,
//   //           name: 'AI Assistant',
//   //           avatar: 'https://placeimg.com/140/140/tech',
//   //         },
//   //       };

//   //       setMessages(prev => GiftedChat.append(prev, [botMessage]));
//   //     }
//   //   } catch (error: any) {
//   //     console.error(
//   //       'OpenRouter error:',
//   //       error?.response?.data || error.message,
//   //     );
//   //   }
//   // }, []);

//   // Demo function to test streaming (you can replace this with actual API call)
//   const testStreaming = useCallback(() => {
//     setIsStreaming(true);
//     setCurrentStreamingMessage('');

//     // Simulate streaming by processing the example data
//     setTimeout(() => {
//       processStreamingData(exampleStreamingData);
//     }, 1000);
//   }, [processStreamingData, exampleStreamingData]);

//   const onSend = useCallback(
//     (newMessages: IMessage[] = []) => {
//       // Add user message to chat
//       setMessages(previousMessages =>
//         GiftedChat.append(previousMessages, newMessages),
//       );

//       // Start streaming response
//       testStreaming();
//     },
//     [testStreaming],
//   );
//   // Add streaming message to display if currently streaming
//   const displayMessages =
//     isStreaming && currentStreamingMessage
//       ? [
//           ...messages,
//           {
//             _id: 'streaming',
//             text: currentStreamingMessage,
//             createdAt: new Date(),
//             user: {
//               _id: 2,
//               name: 'AI Assistant',
//               avatar: 'https://placeimg.com/140/140/tech',
//             },
//           },
//         ]
//       : messages;

//   return (
//     <View style={styles.container}>
//       <View style={styles.testButtonContainer}>
//         <TouchableOpacity style={styles.testButton} onPress={testStreaming}>
//           <Text style={styles.testButtonText}>Test Streaming Response</Text>
//         </TouchableOpacity>
//       </View>
//       <GiftedChat
//         messagesContainerStyle={styles.messagesContainer}
//         messages={displayMessages}
//         onSend={onSend}
//         user={{
//           _id: 1,
//           name: 'Atom',
//           avatar:
//             'https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
//         }}
//         placeholder="Type a message..."
//         imageStyle={styles.imageStyle}
//         alwaysShowSend
//         infiniteScroll
//         renderLoading={() => <ActivityIndicator size="large" color="#007AFF" />}
//         showUserAvatar={true}
//         showAvatarForEveryMessage={true}
//         renderAvatarOnTop={true}
//         renderUsernameOnMessage={true}
//         renderFooter={() =>
//           isStreaming ? (
//             <View style={styles.streamingIndicator}>
//               <ActivityIndicator size="small" color="#007AFF" />
//               <Text style={styles.streamingText}>AI is typing...</Text>
//             </View>
//           ) : null
//         }
//         // isTyping={true}

//         // renderSend={props => {
//         //   return (
//         //     <Send
//         //       onSend={() => {
//         //         onSend(messages);
//         //         console.log('send');
//         //       }}
//         //       {...props}>
//         //       <View
//         //         style={{
//         //           padding: 10,
//         //           justifyContent: 'center',                               //  Render custom send button
//         //           alignItems: 'center',
//         //         }}>
//         //         <Text style={{color: 'red'}}>Send</Text>
//         //       </View>
//         //     </Send>
//         //   );
//         // }}
//         // renderInputToolbar={() => {
//         //   return <View style={{backgroundColor: 'red', height: 100}} />;    // customizing the input toolbar
//         // }}

//         // renderAvatar={props => (
//         //   <View style={styles.avatarContainer}>
//         //     {props.currentMessage?.user._id === 1 ? (
//         //       <View style={[styles.avatar, styles.userAvatar]} />       // Render custom avatar
//         //     ) : (
//         //       <View style={[styles.avatar, styles.botAvatar]} />
//         //     )}
//         //   </View>
//         // )}
//         // renderMessage={props => {
//         //   //   console.log(props);
//         //   return (
//         //     <View style={{padding: }}>
//         //       <View style={{flexDirection: 'row', padding: 5, gap: 5}}>
//         //         <Image
//         //           source={{uri: props.currentMessage.image}}
//         //           style={styles.imageContainer}
//         //         />
//         //         <Image
//         //           source={{uri: props.currentMessage.image}}
//         //           style={styles.imageContainer}
//         //         />
//         //       </View>
//         //       <Text
//         //         style={{
//         //           fontSize: 16,
//         //           fontWeight: 'bold',
//         //           color: 'red',
//         //           width: 250,
//         //         }}>
//         //         {props.currentMessage.text}
//         //       </Text>
//         //     </View>
//         //   );
//         // }}
//       />
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8f9fa',
//   },
//   messagesContainer: {
//     paddingBottom: 20,
//     paddingHorizontal: 10,
//   },

//   avatarContainer: {
//     marginHorizontal: 8,
//   },
//   avatar: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//   },
//   userAvatar: {
//     // backgroundColor: '#007AFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     objectFit: 'contain',
//   },
//   botAvatar: {
//     backgroundColor: '#34C759',
//   },
//   imageContainer: {
//     width: 100,
//     height: 100,
//     borderRadius: 10,
//   },
//   streamingIndicator: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//   },
//   streamingText: {
//     marginLeft: 8,
//     fontSize: 14,
//     color: '#666',
//     fontStyle: 'italic',
//   },
//   imageStyle: {
//     padding: 10,
//   },
//   testButtonContainer: {
//     padding: 10,
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   testButton: {
//     backgroundColor: '#007AFF',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   testButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// base code of chatbot

// import React, {useState, useCallback, useEffect} from 'react';
// import {ActivityIndicator, StyleSheet, View} from 'react-native';
// import {GiftedChat, IMessage} from 'react-native-gifted-chat';

// export const ChatBot = () => {
//   const [messages, setMessages] = useState<IMessage[]>([]);

//   useEffect(() => {
//     setMessages([
//       {
//         _id: 1,
//         text: "Hello! I'm your AI assistant. How can I help you today? 🤖",
//         createdAt: new Date(),
//         user: {
//           _id: 2,
//           name: 'AI Assistant',
//           avatar: 'https://placeimg.com/140/140/tech',
//         },
//       },
//     ]);
//   }, []);

//   const onSend = useCallback((newMessages: IMessage[] = []) => {
//     setMessages(previousMessages =>
//       GiftedChat.append(previousMessages, newMessages),
//     );
//   }, []);

//   return (
//     <View style={styles.container}>
//       <GiftedChat
//         messages={messages}
//         onSend={onSend}
//         user={{
//           _id: 1,
//           name: 'User',
//         }}
//         placeholder="Type a message..."
//         alwaysShowSend
//         infiniteScroll
//         renderLoading={() => <ActivityIndicator size="large" color="#007AFF" />}
//         showUserAvatar={true}
//         showAvatarForEveryMessage={true}
//         renderAvatarOnTop={true}
//         renderUsernameOnMessage={true}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8f9fa',
//   },
// });

// sample response

// const chatbotResponses = {
//   greetings: [
//     'Hello! How can I help you today?',
//     'Hi there! Nice to meet you!',
//     'Hey! What can I do for you?',
//     'Greetings! How are you doing?',
//   ],
//   help: [
//     'I can help you with basic questions and chat with you!',
//     "I'm here to assist you. What would you like to know?",
//     'Feel free to ask me anything!',
//   ],
//   weather: [
//     "I can't check the weather right now, but I hope it's nice where you are!",
//     'The weather is always sunny in our chat! ☀️',
//     "I'd love to know about the weather too!",
//   ],
//   time: [
//     `The current time is ${new Date().toLocaleTimeString()}`,
//     `It's ${new Date().toLocaleTimeString()} right now!`,
//     `Time flies! It's currently ${new Date().toLocaleTimeString()}`,
//   ],
//   default: [
//     "That's interesting! Tell me more.",
//     "I'm not sure I understand. Could you rephrase that?",
//     'Interesting point! What else would you like to discuss?',
//     "I'm still learning. Could you try asking something else?",
//   ],
// };

// const getRandomResponse = (responses: string[]): string => {
//   console.log(Math.floor(Math.random() * responses.length), 'number');
//   return responses[Math.floor(Math.random() * responses.length)];
// };

// const getBotResponse = (userMessage: string): string => {
//   const message = userMessage.toLowerCase();

//   if (
//     message.includes('hello') ||
//     message.includes('hi') ||
//     message.includes('hey')
//   ) {
//     return getRandomResponse(chatbotResponses.greetings);
//   }

//   if (message.includes('help') || message.includes('what can you do')) {
//     return getRandomResponse(chatbotResponses.help);
//   }

//   if (message.includes('weather')) {
//     return getRandomResponse(chatbotResponses.weather);
//   }

//   if (message.includes('time') || message.includes('what time')) {
//     return getRandomResponse(chatbotResponses.time);
//   }

//   if (message.includes('how are you')) {
//     return "I'm doing great, thanks for asking! How about you?";
//   }

//   if (message.includes('bye') || message.includes('goodbye')) {
//     return 'Goodbye! It was nice chatting with you! 👋';
//   }

//   if (message.includes('thank')) {
//     return "You're welcome! I'm happy to help! 😊";
//   }

//   return getRandomResponse(chatbotResponses.default);
// };

// Example streaming data (you can replace this with actual API call)

//   const exampleStreamingData = `data: {"type":"text-delta","text":"Got"}
// data: {"type":"text-delta","text":" it"}
// data: {"type":"text-delta","text":"!"}
// data: {"type":"text-delta","text":" I'll"}
// data: {"type":"text-delta","text":" make"}
// data: {"type":"text-delta","text":" sure"}
// data: {"type":"text-delta","text":" to"}
// data: {"type":"text-delta","text":" provide"}
// data: {"type":"text-delta","text":" suggestions"}
// data: {"type":"text-delta","text":" directly"}
// data: {"type":"text-delta","text":" next"}
// data: {"type":"text-delta","text":" time"}
// data: {"type":"text-delta","text":" without"}
// data: {"type":"text-delta","text":" asking"}
// data: {"type":"text-delta","text":" for"}
// data: {"type":"text-delta","text":" selections"}
// data: {"type":"text-delta","text":"."}
// data: {"type":"text-delta","text":" If"}
// data: {"type":"text-delta","text":" you"}
// data: {"type":"text-delta","text":" need"}
// data: {"type":"text-delta","text":" any"}
// data: {"type":"text-delta","text":" further"}
// data: {"type":"text-delta","text":" assistance"}
// data: {"type":"text-delta","text":" or"}
// data: {"type":"text-delta","text":" have"}
// data: {"type":"text-delta","text":" more"}
// data: {"type":"text-delta","text":" tasks"}
// data: {"type":"text-delta","text":","}
// data: {"type":"text-delta","text":" just"}
// data: {"type":"text-delta","text":" let"}
// data: {"type":"text-delta","text":" me"}
// data: {"type":"text-delta","text":" know"}
// data: {"type":"text-delta","text":"."}
// data: {"type":"text-delta","text":" Thank"}
// data: {"type":"text-delta","text":" you"}
// data: {"type":"text-delta","text":"!"}
// data: {"type":"completion","conversationId":"conv_1759989900506_bx5krk43p","isNewConversation":false,"tokenUsage":{"promptTokens":6379,"completionTokens":38,"totalTokens":6417}}
// data: [DONE]`;

// working code

// import React, {useState, useCallback, useEffect} from 'react';
// import {ActivityIndicator, StyleSheet, View, Text} from 'react-native';
// import {GiftedChat, IMessage} from 'react-native-gifted-chat';
// import Markdown from 'react-native-markdown-display';

// export const ChatBot = () => {
//   const [messages, setMessages] = useState<IMessage[]>([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const [isStreaming, setIsStreaming] = useState(false);
//   const [currentStreamingMessage, setCurrentStreamingMessage] =
//     useState<string>('');

//   useEffect(() => {
//     setMessages([
//       {
//         _id: 1,
//         text: "Hello! I'm your AI assistant. How can I help you today? 🤖",
//         createdAt: new Date(),
//         user: {
//           _id: 2,
//           name: 'AI Assistant',
//           avatar: 'https://placeimg.com/140/140/tech',
//         },
//         image:
//           'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
//         // quickReplies: {
//         //   type: 'checkbox', // or 'radio',
//         //   values: [
//         //     {
//         //       title: 'Yes, let me show you with a picture!',
//         //       value: 'yes_picture',
//         //     },
//         //     {
//         //       title: 'Nope. What?',
//         //       value: 'no',
//         //     },
//         //   ],
//         // },
//       },
//     ]);
//   }, []);

//   const onSend = useCallback(async (newMessages: IMessage[] = []) => {
//     setMessages(prev => GiftedChat.append(prev, newMessages));
//     setIsTyping(true);
//     setIsStreaming(true);
//     setCurrentStreamingMessage('');

//     try {
//       console.log(newMessages, 'newMessages');

//       // Create a streaming request using fetch instead of axios for better streaming support
//       const response = await fetch(
//         'https://openrouter.ai/api/v1/chat/completions',
//         {
//           method: 'POST',
//           headers: {
//             Authorization:
//               'Bearer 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',
//             'HTTP-Referer': 'https://mychatbot.com',
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             model: 'meta-llama/llama-3.3-70b-instruct:free',
//             messages: [{role: 'user', content: newMessages[0].text}],
//             stream: true,
//           }),
//         },
//       );
//       console.log(response, 'response');

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       // For React Native, we'll simulate streaming by processing the response
//       // and updating the UI progressively
//       const responseText = await response.text();
//       console.log(responseText, 'responseText');
//       // Split the response into lines and process each SSE event
//       const lines = responseText.split('\n');
//       let fullResponse = '';

//       // Process each line and simulate streaming
//       for (const line of lines) {
//         if (line.startsWith('data: ')) {
//           const dataContent = line.substring(6);

//           if (dataContent === '[DONE]') {
//             // Streaming complete
//             setIsStreaming(false);
//             const botMessage: IMessage = {
//               _id: Math.round(Math.random() * 1000000),
//               text: fullResponse,
//               createdAt: new Date(),
//               user: {
//                 _id: 2,
//                 name: 'AI Assistant',
//                 avatar: 'https://placeimg.com/140/140/tech',
//               },
//             };
//             setMessages(prev => GiftedChat.append(prev, [botMessage]));
//             setCurrentStreamingMessage('');
//             return;
//           } else {
//             try {
//               const parsed = JSON.parse(dataContent);
//               if (
//                 parsed.choices &&
//                 parsed.choices[0] &&
//                 parsed.choices[0].delta &&
//                 parsed.choices[0].delta.content
//               ) {
//                 const content = parsed.choices[0].delta.content;
//                 fullResponse += content;

//                 // Update the streaming message
//                 setCurrentStreamingMessage(fullResponse);

//                 // Add a small delay to simulate streaming effect
//                 await new Promise(resolve => setTimeout(resolve, 50));
//               }
//             } catch (error) {
//               console.warn('Failed to parse data line:', dataContent);
//             }
//           }
//         }
//       }
//     } catch (error: any) {
//       console.error(
//         'OpenRouter error:',
//         error?.response?.data || error.message,
//       );

//       // Fallback to non-streaming response on error
//       // try {
//       //   const response = await axios.post(
//       //     'https://openrouter.ai/api/v1/chat/completions',
//       //     {
//       //       model: 'meta-llama/llama-3.3-70b-instruct:free',
//       //       messages: [{role: 'user', content: newMessages[0].text}],
//       //       stream: false,
//       //     },
//       //     {
//       //       headers: {
//       //         Authorization:
//       //           'Bearer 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',
//       //         'HTTP-Referer': 'https://mychatbot.com',
//       //         'Content-Type': 'application/json',
//       //       },
//       //     },
//       //   );

//       //   const botReply = response.data.choices?.[0]?.message?.content;
//       //   if (botReply) {
//       //     const botMessage: IMessage = {
//       //       _id: Math.round(Math.random() * 1000000),
//       //       text: botReply,
//       //       createdAt: new Date(),
//       //       user: {
//       //         _id: 2,
//       //         name: 'AI Assistant',
//       //         avatar: 'https://placeimg.com/140/140/tech',
//       //       },
//       //     };
//       //     setMessages(prev => GiftedChat.append(prev, [botMessage]));
//       //   }
//       // } catch (fallbackError) {
//       //   console.error('Fallback error:', fallbackError);
//       // }
//     } finally {
//       setIsTyping(false);
//       setIsStreaming(false);
//     }
//   }, []);

//   const displayMessages =
//     isStreaming && currentStreamingMessage
//       ? [
//           ...messages,
//           {
//             _id: 'streaming',
//             text: currentStreamingMessage,
//             createdAt: new Date(),
//             user: {
//               _id: 2,
//               name: 'AI Assistant',
//               avatar: 'https://placeimg.com/140/140/tech',
//             },
//           },
//         ]
//       : messages;

//   // Custom message renderer to support markdown
//   const renderMessage = (props: any) => {
//     const {currentMessage} = props;

//     // Check if the message is from the AI assistant
//     if (currentMessage.user._id === 2) {
//       return (
//         <View style={styles.messageContainer}>
//           <View style={styles.aiMessageBubble}>
//             <Markdown style={markdownStyles}>{currentMessage.text}</Markdown>
//           </View>
//         </View>
//       );
//     }

//     // Default message rendering for user messages
//     return (
//       <View style={styles.messageContainer}>
//         <View style={styles.userMessageBubble}>
//           <Text style={styles.userMessageText}>{currentMessage.text}</Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <GiftedChat
//         messagesContainerStyle={styles.messagesContainer}
//         messages={displayMessages}
//         onSend={onSend}
//         user={{
//           _id: 1,
//           name: 'Atom',
//           avatar:
//             'https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
//         }}
//         isTyping={isTyping}
//         placeholder="Type a message..."
//         imageStyle={styles.imageStyle}
//         alwaysShowSend
//         infiniteScroll
//         renderLoading={() => <ActivityIndicator size="large" color="#007AFF" />}
//         showUserAvatar={true}
//         showAvatarForEveryMessage={true}
//         renderAvatarOnTop={true}
//         renderUsernameOnMessage={true}
//         renderFooter={() =>
//           isStreaming ? (
//             <View style={styles.streamingIndicator}>
//               <ActivityIndicator size="small" color="#007AFF" />
//               <Text style={styles.streamingText}>AI is typing...</Text>
//             </View>
//           ) : null
//         }
//         renderMessage={renderMessage}
//       />
//     </View>
//   );
// };
// // Enhanced markdown styles for AI messages
// const markdownStyles = {
//   body: {
//     fontSize: 16,
//     color: '#1a1a1a',
//     lineHeight: 24,
//     fontFamily: 'System',
//   },
//   paragraph: {
//     marginBottom: 12,
//     marginTop: 0,
//   },
//   heading1: {
//     fontSize: 24,
//     fontWeight: 'bold' as const,
//     color: '#1a1a1a',
//     marginBottom: 16,
//     marginTop: 20,
//     lineHeight: 32,
//   },
//   heading2: {
//     fontSize: 20,
//     fontWeight: 'bold' as const,
//     color: '#1a1a1a',
//     marginBottom: 12,
//     marginTop: 16,
//     lineHeight: 28,
//   },
//   heading3: {
//     fontSize: 18,
//     fontWeight: 'bold' as const,
//     color: '#1a1a1a',
//     marginBottom: 8,
//     marginTop: 12,
//     lineHeight: 24,
//   },
//   code_inline: {
//     backgroundColor: '#f6f8fa',
//     paddingHorizontal: 6,
//     paddingVertical: 3,
//     borderRadius: 6,
//     fontSize: 14,
//     fontFamily: 'Courier New',
//     color: '#e83e8c',
//     borderWidth: 1,
//     borderColor: '#e1e4e8',
//   },
//   code_block: {
//     backgroundColor: '#f6f8fa',
//     padding: 16,
//     borderRadius: 12,
//     marginVertical: 12,
//     fontSize: 14,
//     fontFamily: 'Courier New',
//     borderWidth: 1,
//     borderColor: '#e1e4e8',
//     overflow: 'hidden' as const,
//   },
//   blockquote: {
//     borderLeftWidth: 4,
//     borderLeftColor: '#007AFF',
//     paddingLeft: 16,
//     paddingVertical: 8,
//     marginVertical: 12,
//     backgroundColor: '#f8f9fa',
//     borderRadius: 0,
//     borderTopRightRadius: 8,
//     borderBottomRightRadius: 8,
//     fontStyle: 'italic' as const,
//     color: '#586069',
//   },
//   link: {
//     color: '#0366d6',
//     textDecorationLine: 'underline' as const,
//     fontWeight: '500' as const,
//   },
//   strong: {
//     fontWeight: 'bold' as const,
//     color: '#1a1a1a',
//   },
//   em: {
//     fontStyle: 'italic' as const,
//     color: '#586069',
//   },
//   list_item: {
//     marginBottom: 6,
//     paddingLeft: 4,
//   },
//   bullet_list: {
//     marginVertical: 12,
//     paddingLeft: 8,
//   },
//   ordered_list: {
//     marginVertical: 12,
//     paddingLeft: 8,
//   },
//   table: {
//     borderWidth: 1,
//     borderColor: '#e1e4e8',
//     borderRadius: 8,
//     marginVertical: 12,
//     backgroundColor: '#fff',
//   },
//   thead: {
//     backgroundColor: '#f6f8fa',
//   },
//   tbody: {
//     backgroundColor: '#fff',
//   },
//   th: {
//     padding: 12,
//     fontWeight: 'bold' as const,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e1e4e8',
//     color: '#1a1a1a',
//   },
//   td: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f6f8fa',
//     color: '#1a1a1a',
//   },
//   hr: {
//     backgroundColor: '#e1e4e8',
//     height: 1,
//     marginVertical: 20,
//   },
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8f9fa',
//   },
//   messagesContainer: {
//     paddingBottom: 20,
//     // paddingHorizontal: 10,
//   },
//   messageContainer: {
//     marginVertical: 4,
//     marginHorizontal: 8,
//   },
//   aiMessageBubble: {
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     padding: 16,
//     maxWidth: '90%',
//     alignSelf: 'flex-start',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     elevation: 3,
//     borderWidth: 1,
//     borderColor: '#f0f0f0',
//   },
//   userMessageBubble: {
//     backgroundColor: '#007AFF',
//     borderRadius: 16,
//     padding: 16,
//     maxWidth: '90%',
//     alignSelf: 'flex-end',
//     shadowColor: '#007AFF',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   userMessageText: {
//     color: '#fff',
//     fontSize: 16,
//     lineHeight: 24,
//     fontWeight: '400' as const,
//   },
//   avatarContainer: {
//     marginHorizontal: 8,
//   },
//   avatar: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//   },
//   userAvatar: {
//     // backgroundColor: '#007AFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     objectFit: 'contain',
//   },
//   botAvatar: {
//     backgroundColor: '#34C759',
//   },
//   imageContainer: {
//     width: 100,
//     height: 100,
//     borderRadius: 10,
//   },
//   streamingIndicator: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//   },
//   streamingText: {
//     marginLeft: 8,
//     fontSize: 14,
//     color: '#666',
//     fontStyle: 'italic',
//   },
//   imageStyle: {
//     padding: 10,
//   },
//   testButtonContainer: {
//     padding: 10,
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   testButton: {
//     backgroundColor: '#007AFF',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   testButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });
