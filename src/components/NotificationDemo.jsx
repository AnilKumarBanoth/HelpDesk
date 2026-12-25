import React from 'react';
import { useNotifications } from '../context/NotificationContext';

const NotificationDemo = () => {
  const { addNotification } = useNotifications();

  const showInfoNotification = () => {
    addNotification({
      title: 'Information',
      message: 'This is an informational notification',
      type: 'info'
    });
  };

  const showSuccessNotification = () => {
    addNotification({
      title: 'Success',
      message: 'Operation completed successfully',
      type: 'success'
    });
  };

  const showWarningNotification = () => {
    addNotification({
      title: 'Warning',
      message: 'Please be careful with this action',
      type: 'warning'
    });
  };

  const showErrorNotification = () => {
    addNotification({
      title: 'Error',
      message: 'Something went wrong. Please try again.',
      type: 'error'
    });
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Notification System Demo</h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={showInfoNotification}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Info
        </button>
        <button
          onClick={showSuccessNotification}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Success
        </button>
        <button
          onClick={showWarningNotification}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          Warning
        </button>
        <button
          onClick={showErrorNotification}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Error
        </button>
      </div>
    </div>
  );
};

export default NotificationDemo;