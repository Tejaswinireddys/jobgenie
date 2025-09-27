import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
  BellIcon,
} from '@heroicons/react/24/outline';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface NotificationAction {
  label: string;
  onClick: () => void;
  style?: 'primary' | 'secondary';
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number;
  actions?: NotificationAction[];
  persistent?: boolean;
  timestamp?: Date;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => string;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: React.ReactNode;
  maxNotifications?: number;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
  maxNotifications = 5,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const newNotification: Notification = {
      ...notification,
      id,
      timestamp: new Date(),
      duration: notification.duration ?? (notification.type === 'error' ? 0 : 5000),
    };

    setNotifications(prev => {
      const updated = [newNotification, ...prev];
      return updated.slice(0, maxNotifications);
    });

    // Auto-remove if not persistent and has duration
    if (!notification.persistent && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, newNotification.duration);
    }

    return id;
  }, [maxNotifications]);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications,
      addNotification,
      removeNotification,
      clearAll,
    }}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotifications();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md w-full">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRemove={() => removeNotification(notification.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onRemove: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onRemove }) => {
  const getNotificationStyles = (type: NotificationType) => {
    const styles = {
      success: {
        bg: 'bg-green-50 border-green-200',
        text: 'text-green-800',
        titleText: 'text-green-900',
        icon: CheckCircleIcon,
        iconColor: 'text-green-600',
      },
      error: {
        bg: 'bg-red-50 border-red-200',
        text: 'text-red-800',
        titleText: 'text-red-900',
        icon: XCircleIcon,
        iconColor: 'text-red-600',
      },
      warning: {
        bg: 'bg-yellow-50 border-yellow-200',
        text: 'text-yellow-800',
        titleText: 'text-yellow-900',
        icon: ExclamationTriangleIcon,
        iconColor: 'text-yellow-600',
      },
      info: {
        bg: 'bg-blue-50 border-blue-200',
        text: 'text-blue-800',
        titleText: 'text-blue-900',
        icon: InformationCircleIcon,
        iconColor: 'text-blue-600',
      },
    };
    return styles[type];
  };

  const styles = getNotificationStyles(notification.type);
  const Icon = styles.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      className={`p-4 rounded-xl shadow-lg border backdrop-blur-sm ${styles.bg}`}
      role="alert"
      aria-live={notification.type === 'error' ? 'assertive' : 'polite'}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <Icon className={`w-5 h-5 ${styles.iconColor}`} aria-hidden="true" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className={`font-semibold text-sm ${styles.titleText}`}>
            {notification.title}
          </h4>
          <p className={`text-sm mt-1 ${styles.text}`}>
            {notification.message}
          </p>
          
          {notification.actions && notification.actions.length > 0 && (
            <div className="mt-3 flex space-x-2">
              {notification.actions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => {
                    action.onClick();
                    if (action.style !== 'secondary') {
                      onRemove();
                    }
                  }}
                  className={`text-sm font-medium rounded-lg px-3 py-1 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    action.style === 'primary'
                      ? `bg-${notification.type === 'success' ? 'green' : notification.type === 'error' ? 'red' : notification.type === 'warning' ? 'yellow' : 'blue'}-600 text-white hover:bg-${notification.type === 'success' ? 'green' : notification.type === 'error' ? 'red' : notification.type === 'warning' ? 'yellow' : 'blue'}-700 focus:ring-${notification.type === 'success' ? 'green' : notification.type === 'error' ? 'red' : notification.type === 'warning' ? 'yellow' : 'blue'}-500`
                      : `${styles.text} hover:underline focus:ring-gray-500`
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
          
          {notification.timestamp && (
            <p className="text-xs text-gray-500 mt-2">
              {notification.timestamp.toLocaleTimeString()}
            </p>
          )}
        </div>
        
        <button
          onClick={onRemove}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded"
          aria-label="Dismiss notification"
        >
          <XMarkIcon className="w-4 h-4" />
        </button>
      </div>
      
      {/* Progress bar for timed notifications */}
      {!notification.persistent && notification.duration > 0 && (
        <motion.div
          className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className={`h-full bg-${notification.type === 'success' ? 'green' : notification.type === 'error' ? 'red' : notification.type === 'warning' ? 'yellow' : 'blue'}-400`}
            initial={{ width: '100%' }}
            animate={{ width: '0%' }}
            transition={{ duration: notification.duration / 1000, ease: 'linear' }}
          />
        </motion.div>
      )}
    </motion.div>
  );
};

// Convenience hooks for specific notification types
export const useSuccessNotification = () => {
  const { addNotification } = useNotifications();
  return useCallback((title: string, message: string, actions?: NotificationAction[]) => {
    return addNotification({ type: 'success', title, message, actions });
  }, [addNotification]);
};

export const useErrorNotification = () => {
  const { addNotification } = useNotifications();
  return useCallback((title: string, message: string, actions?: NotificationAction[]) => {
    return addNotification({ type: 'error', title, message, actions, persistent: true });
  }, [addNotification]);
};

export const useWarningNotification = () => {
  const { addNotification } = useNotifications();
  return useCallback((title: string, message: string, actions?: NotificationAction[]) => {
    return addNotification({ type: 'warning', title, message, actions });
  }, [addNotification]);
};

export const useInfoNotification = () => {
  const { addNotification } = useNotifications();
  return useCallback((title: string, message: string, actions?: NotificationAction[]) => {
    return addNotification({ type: 'info', title, message, actions });
  }, [addNotification]);
};

// Pre-built notification templates
export const useJobApplicationNotifications = () => {
  const addSuccess = useSuccessNotification();
  const addError = useErrorNotification();
  const addInfo = useInfoNotification();

  return {
    applicationSubmitted: (jobTitle: string, company: string) => {
      addSuccess(
        'Application Submitted!',
        `Your application for ${jobTitle} at ${company} has been submitted successfully.`,
        [
          { label: 'View Applications', onClick: () => window.location.href = '/applications', style: 'primary' as const },
          { label: 'Apply to Similar Jobs', onClick: () => {/* search similar */}, style: 'secondary' as const },
        ]
      );
    },
    
    applicationFailed: (jobTitle: string, error: string, retryFn?: () => void) => {
      const actions = [
        { label: 'Contact Support', onClick: () => window.location.href = '/contact', style: 'primary' as const },
      ];
      
      if (retryFn) {
        actions.unshift({ label: 'Try Again', onClick: retryFn, style: 'secondary' as const });
      }
      
      addError(
        'Application Failed',
        `Failed to submit application for ${jobTitle}. ${error}`,
        actions
      );
    },
    
    resumeUploaded: () => {
      addSuccess(
        'Resume Uploaded!',
        'Your resume has been uploaded and is ready to use for job applications.',
        [
          { label: 'View Resume', onClick: () => window.location.href = '/resumes', style: 'primary' as const },
        ]
      );
    },
    
    jobSaved: (jobTitle: string) => {
      addInfo(
        'Job Saved',
        `${jobTitle} has been added to your saved jobs.`,
        [
          { label: 'View Saved Jobs', onClick: () => window.location.href = '/jobs/saved', style: 'primary' as const },
        ]
      );
    },
  };
};