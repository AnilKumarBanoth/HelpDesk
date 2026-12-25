import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommentComposer = ({ onSubmit, currentUser }) => {
  const [comment, setComment] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!comment?.trim() && attachments?.length === 0) return;

    setIsSubmitting(true);
    
    const newMessage = {
      id: Date.now(),
      type: 'comment',
      content: comment,
      author: {
        name: currentUser?.name,
        role: currentUser?.role,
        avatar: currentUser?.avatar
      },
      timestamp: new Date()?.toISOString(),
      attachments: attachments
    };

    await onSubmit(newMessage);
    setComment('');
    setAttachments([]);
    setIsSubmitting(false);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    const newAttachments = files?.map(file => ({
      id: Date.now() + Math.random(),
      name: file?.name,
      size: formatFileSize(file?.size),
      type: file?.type,
      url: URL.createObjectURL(file)
    }));
    
    setAttachments(prev => [...prev, ...newAttachments]);
    e.target.value = '';
  };

  const removeAttachment = (attachmentId) => {
    setAttachments(prev => prev?.filter(att => att?.id !== attachmentId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <textarea
            value={comment}
            onChange={(e) => setComment(e?.target?.value)}
            placeholder="Add a comment..."
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>

        {attachments?.length > 0 && (
          <div className="mb-4 space-y-2">
            {attachments?.map((attachment) => (
              <div key={attachment?.id} className="flex items-center justify-between p-2 bg-muted rounded-md">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={attachment?.type?.startsWith('image/') ? "Image" : "Paperclip"} 
                    size={16} 
                    className="text-muted-foreground" 
                  />
                  <span className="text-sm text-foreground">{attachment?.name}</span>
                  <span className="text-xs text-muted-foreground">({attachment?.size})</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeAttachment(attachment?.id)}
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              accept="image/*,.pdf,.doc,.docx,.txt"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef?.current?.click()}
            >
              <Icon name="Paperclip" size={16} className="mr-2" />
              Attach Files
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setComment('');
                setAttachments([]);
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={(!comment?.trim() && attachments?.length === 0) || isSubmitting}
              loading={isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post Comment'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CommentComposer;