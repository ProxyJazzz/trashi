import React from 'react';
import { motion } from 'framer-motion';
import Chat from '../components/Chat';

const ChatPage = () => {
  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '30px' }}
      >
        <h1 style={{ 
          fontSize: '48px', 
          fontWeight: 300, 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase',
          color: '#ffffff',
          marginBottom: '10px'
        }}>
          COMMUNITY
        </h1>
        <p style={{ 
          color: '#9ca3af', 
          fontSize: '12px', 
          textTransform: 'uppercase', 
          letterSpacing: '0.2em' 
        }}>
          Discuss asteroids with the community
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Chat />
      </motion.div>
    </div>
  );
};

export default ChatPage;
