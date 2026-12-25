import React from 'react';
import Icon from '../../../components/AppIcon';

const ConversationThread = ({ messages = [] }) => {
  if (!messages || messages.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <p className="text-sm text-muted-foreground">No conversation yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      {messages.map((msg) => (
        <div key={msg.id} className="flex items-start space-x-3">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
            <Icon name="User" size={16} className="text-muted-foreground" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div className="text-sm text-foreground font-medium">
                {msg.author?.name || 'User'}
                {msg.author?.role ? (
                  <span className="ml-2 text-xs text-muted-foreground">{msg.author.role}</span>
                ) : null}
              </div>
              <div className="text-xs text-muted-foreground">
                {msg.timestamp ? new Date(msg.timestamp)?.toLocaleString() : ''}
              </div>
            </div>
            <div className="mt-2 text-sm text-foreground whitespace-pre-wrap">
              {msg.content}
            </div>
            {Array.isArray(msg.attachments) && msg.attachments.length > 0 && (
              <div className="mt-3 space-y-1">
                {msg.attachments.map((att) => (
                  <div key={att.id} className="text-xs text-muted-foreground flex items-center space-x-2">
                    <Icon name="Paperclip" size={14} />
                    <a href={att.url} target="_blank" rel="noreferrer" className="underline">
                      {att.name}
                    </a>
                    <span>({att.size})</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ConversationThread;