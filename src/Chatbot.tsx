import React, {useState, useCallback, useEffect} from 'react';
import {ActivityIndicator, StyleSheet, View, Text} from 'react-native';
import {GiftedChat, IMessage} from 'react-native-gifted-chat';
import Markdown from 'react-native-markdown-display';
import EventSource from 'react-native-sse';
import {API_CONFIG} from './config';

export const ChatBot = () => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentStreamingMessage, setCurrentStreamingMessage] =
    useState<string>('');
  const [eventSource, setEventSource] = useState<EventSource | null>(null);
  const [text, setText] = useState('');

  // useEffect(() => {
  //   setMessages([
  //     {
  //       _id: 1,
  //       text: "Hello! I'm your AI assistant. How can I help you today? 🤖",
  //       createdAt: new Date(),
  //       user: {
  //         _id: 2,
  //         name: 'AI Assistant',
  //         avatar: 'https://placeimg.com/140/140/tech',
  //       },
  //       image:
  //         'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
  //       // quickReplies: {
  //       //   type: 'checkbox', // or 'radio',
  //       //   values: [
  //       //     {
  //       //       title: 'Yes, let me show you with a picture!',
  //       //       value: 'yes_picture',
  //       //     },
  //       //     {
  //       //       title: 'Nope. What?',
  //       //       value: 'no',
  //       //     },
  //       //   ],
  //       // },
  //     },
  //   ]);
  // }, []);

  // Cleanup EventSource on component unmount
  useEffect(() => {
    return () => {
      if (eventSource) {
        eventSource.close();
      }
    };
  }, [eventSource]);

  const onSend = useCallback(
    async (newMessages: IMessage[] = []) => {
      setMessages(prev => GiftedChat.append(prev, newMessages));
      setIsTyping(true);
      setIsStreaming(true);
      setCurrentStreamingMessage('');

      try {
        // Create SSE connection using react-native-sse
        const es = new EventSource(API_CONFIG.OPENROUTER_BASE_URL, {
          method: 'POST',
          headers: {
            // Authorization: `Bearer ${API_CONFIG.OPENROUTER_API_KEY}`,
            'HTTP-Referer': API_CONFIG.HTTP_REFERER,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: text,
            // model: API_CONFIG.MODEL,
            // messages: [{role: 'user', content: newMessages[0].text}],
            // stream: true,
          }),
        });

        // Store EventSource reference for cleanup
        setEventSource(es);

        let fullResponse = '';

        // Handle incoming messages
        es.addEventListener('message', event => {
          try {
            console.log('event', event.data);
            // console.log('event.data', event.data);
            if (event.data) {
              // Check if this is the [DONE] signal
              if (event.data === '[DONE]') {
                // console.log('Stream completed with [DONE] signal');
                setIsStreaming(false);
                es.close();
                return;
              }

              // Try to parse as JSON for regular data
              const data = JSON.parse(event.data);
              // console.log('data', data);
              // console.log('data asdd', data);

              if (data?.text) {
                const content = data.text;
                fullResponse += content;
                setCurrentStreamingMessage(fullResponse);
              }
            }
          } catch (error) {
            console.warn('Failed to parse SSE data:', event.data);
          }
        });

        // Handle stream completion
        es.addEventListener('close', () => {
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
          es.close();
        });

        // Handle errors
        es.addEventListener('error', error => {
          console.error('SSE Error:', error);

          // Show user-friendly error message
          if ('message' in error && error.message) {
            try {
              const errorMessage = JSON.parse(error.message);
              if (errorMessage?.error?.message) {
                console.error('API Error:', errorMessage.error.message);
              }
            } catch (parseError) {
              console.error('Error parsing API response:', parseError);
            }
          }

          setIsStreaming(false);
          es.close();
        });
      } catch (error: any) {
        console.error(
          'OpenRouter error:',
          error?.response?.data || error.message,
        );
        setIsStreaming(false);
      } finally {
        setIsTyping(false);
        setText(''); // Clear the text input
      }
    },
    [text],
  );

  const handleSendFromEnter = useCallback(() => {
    if (text.trim()) {
      const newMessage: IMessage = {
        _id: Math.round(Math.random() * 1000000),
        text: text.trim(),
        createdAt: new Date(),
        user: {
          _id: 1,
          name: 'Atom',
          avatar:
            'https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
        },
      };
      onSend([newMessage]);
    }
  }, [text, onSend]);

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
    // console.log('currentMessage', currentMessage);

    if (currentMessage.user._id === 2) {
      return (
        <View style={styles.messageContainer}>
          <View style={styles.aiMessageBubble}>
            <Markdown style={markdownStyles}>{currentMessage.text}</Markdown>
          </View>
        </View>
      );
    }

    // Default message rendering for user messages
    return (
      <View style={styles.messageContainer}>
        <View style={styles.userMessageBubble}>
          <Text style={styles.userMessageText}>{currentMessage.text}</Text>
        </View>
      </View>
    );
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
        textInputProps={{
          multiline: false,
          value: text,
          onChangeText: setText,
          onSubmitEditing: handleSendFromEnter,
        }}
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
    color: 'red',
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
    // padding: 16,
    paddingHorizontal: 16,
    paddingVertical: 20,
    // marginBottom: 20,
    // maxWidth: '85%',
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
    maxWidth: '85%',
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
