import React, {useState, useCallback, useEffect} from 'react';
import {ActivityIndicator, StyleSheet, View, Text} from 'react-native';
import {GiftedChat, IMessage} from 'react-native-gifted-chat';
import Markdown from 'react-native-markdown-display';

export const ChatBot = () => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentStreamingMessage, setCurrentStreamingMessage] =
    useState<string>('');

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: "Hello! I'm your AI assistant. How can I help you today? 🤖",
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'AI Assistant',
          avatar: 'https://placeimg.com/140/140/tech',
        },
        image:
          'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
        // quickReplies: {
        //   type: 'checkbox', // or 'radio',
        //   values: [
        //     {
        //       title: 'Yes, let me show you with a picture!',
        //       value: 'yes_picture',
        //     },
        //     {
        //       title: 'Nope. What?',
        //       value: 'no',
        //     },
        //   ],
        // },
      },
    ]);
  }, []);

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    setMessages(prev => GiftedChat.append(prev, newMessages));
    setIsTyping(true);
    setIsStreaming(true);
    setCurrentStreamingMessage('');

    try {
      // Create a streaming request using fetch instead of axios for better streaming support
      const response = await fetch(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            Authorization:
              'Bearer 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',
            'HTTP-Referer': 'https://mychatbot.com',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'meta-llama/llama-3.3-70b-instruct:free',
            messages: [{role: 'user', content: newMessages[0].text}],
            stream: true,
          }),
        },
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // For React Native, we'll simulate streaming by processing the response
      // and updating the UI progressively
      const responseText = await response.text();
      console.log(responseText, 'responseText');
      // Split the response into lines and process each SSE event
      const lines = responseText.split('\n');
      let fullResponse = '';

      // Process each line and simulate streaming
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const dataContent = line.substring(6);

          if (dataContent === '[DONE]') {
            // Streaming complete
            setIsStreaming(false);
            const botMessage: IMessage = {
              _id: Math.round(Math.random() * 1000000),
              text: fullResponse,
              createdAt: new Date(),
              user: {
                _id: 2,
                name: 'AI Assistant',
                avatar: 'https://placeimg.com/140/140/tech',
              },
            };
            setMessages(prev => GiftedChat.append(prev, [botMessage]));
            setCurrentStreamingMessage('');
            return;
          } else {
            try {
              const parsed = JSON.parse(dataContent);
              if (
                parsed.choices &&
                parsed.choices[0] &&
                parsed.choices[0].delta &&
                parsed.choices[0].delta.content
              ) {
                const content = parsed.choices[0].delta.content;
                fullResponse += content;

                // Update the streaming message
                setCurrentStreamingMessage(fullResponse);

                // Add a small delay to simulate streaming effect
                await new Promise(resolve => setTimeout(resolve, 50));
              }
            } catch (error) {
              console.warn('Failed to parse data line:', dataContent);
            }
          }
        }
      }
    } catch (error: any) {
      console.error(
        'OpenRouter error:',
        error?.response?.data || error.message,
      );

      // Fallback to non-streaming response on error
      // try {
      //   const response = await axios.post(
      //     'https://openrouter.ai/api/v1/chat/completions',
      //     {
      //       model: 'meta-llama/llama-3.3-70b-instruct:free',
      //       messages: [{role: 'user', content: newMessages[0].text}],
      //       stream: false,
      //     },
      //     {
      //       headers: {
      //         Authorization:
      //           'Bearer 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',
      //         'HTTP-Referer': 'https://mychatbot.com',
      //         'Content-Type': 'application/json',
      //       },
      //     },
      //   );

      //   const botReply = response.data.choices?.[0]?.message?.content;
      //   if (botReply) {
      //     const botMessage: IMessage = {
      //       _id: Math.round(Math.random() * 1000000),
      //       text: botReply,
      //       createdAt: new Date(),
      //       user: {
      //         _id: 2,
      //         name: 'AI Assistant',
      //         avatar: 'https://placeimg.com/140/140/tech',
      //       },
      //     };
      //     setMessages(prev => GiftedChat.append(prev, [botMessage]));
      //   }
      // } catch (fallbackError) {
      //   console.error('Fallback error:', fallbackError);
      // }
    } finally {
      setIsTyping(false);
      setIsStreaming(false);
    }
  }, []);

  const displayMessages =
    isStreaming && currentStreamingMessage
      ? [
          {
            _id: 'streaming',
            text: currentStreamingMessage,
            createdAt: new Date(),
            user: {
              _id: 2,
              name: 'AI Assistant',
              avatar: 'https://placeimg.com/140/140/tech',
            },
          },
          ...messages,
        ]
      : messages;

  // Custom message renderer to support markdown
  const renderMessage = (props: any) => {
    const {currentMessage} = props;
    console.log('currentMessage', currentMessage);

    // Check if the message is from the AI assistant
    // if (currentMessage.user._id === 2) {
    return (
      <View style={styles.messageContainer}>
        <View style={styles.aiMessageBubble}>
          <Markdown style={markdownStyles}>{currentMessage.text}</Markdown>
        </View>
      </View>
    );
    // }

    // Default message rendering for user messages
    // return (
    //   <View style={styles.messageContainer}>
    //     <View style={styles.userMessageBubble}>
    //       <Text style={styles.userMessageText}>{currentMessage.text}</Text>
    //     </View>
    //   </View>
    // );
  };

  return (
    <View style={styles.container}>
      <GiftedChat
        messagesContainerStyle={styles.messagesContainer}
        messages={displayMessages}
        onSend={onSend}
        user={{
          _id: 1,
          name: 'Atom',
          avatar:
            'https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
        }}
        isTyping={isTyping}
        placeholder="Type a message..."
        imageStyle={styles.imageStyle}
        alwaysShowSend
        infiniteScroll
        renderLoading={() => <ActivityIndicator size="large" color="#007AFF" />}
        showUserAvatar={true}
        showAvatarForEveryMessage={true}
        renderAvatarOnTop={true}
        renderUsernameOnMessage={true}
        renderFooter={() =>
          isStreaming ? (
            <View style={styles.streamingIndicator}>
              <ActivityIndicator size="small" color="#007AFF" />
              <Text style={styles.streamingText}>AI is typing...</Text>
            </View>
          ) : null
        }
        renderMessage={renderMessage}
      />
    </View>
  );
};
// Enhanced markdown styles for AI messages
const markdownStyles = {
  body: {
    fontSize: 16,
    color: '#1a1a1a',
    lineHeight: 24,
    fontFamily: 'System',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  messagesContainer: {
    paddingBottom: 20,
    // paddingHorizontal: 10,
  },
  messageContainer: {
    marginVertical: 4,
    marginHorizontal: 8,
  },
  aiMessageBubble: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    maxWidth: '90%',
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  userMessageBubble: {
    backgroundColor: '#007AFF',
    borderRadius: 16,
    padding: 16,
    maxWidth: '90%',
    alignSelf: 'flex-end',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  userMessageText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  avatarContainer: {
    marginHorizontal: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  userAvatar: {
    // backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    objectFit: 'contain',
  },
  botAvatar: {
    backgroundColor: '#34C759',
  },
  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  streamingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  streamingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  imageStyle: {
    padding: 10,
  },
  testButtonContainer: {
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  testButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  testButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
