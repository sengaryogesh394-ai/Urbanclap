import { io, Socket } from 'socket.io-client';
import { store } from '@/store';
import { showBookingRequest, updateBookingInList } from '@/store/slices/bookingSlice';
import { addMessage } from '@/store/slices/chatSlice';
import { addNotification } from '@/store/slices/notificationSlice';
import { SocketEvents, BookingRequest, ChatMessage, AppNotification } from '@/types';

class SocketService {
  private socket: Socket | null = null;
  private isConnected = false;

  initialize() {
    console.log('SocketService initialized');
  }

  connect(vendorId: string, token: string) {
    if (this.socket) {
      this.disconnect();
    }

    // Replace with your actual socket server URL
    const SOCKET_URL = __DEV__ ? 'http://localhost:3001' : 'https://your-api-domain.com';

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
        vendorId,
      },
      transports: ['websocket'],
    });

    this.setupEventListeners();
  }

  private setupEventListeners() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('✅ Socket connected');
      this.isConnected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('❌ Socket disconnected');
      this.isConnected = false;
    });

    // Booking events
    this.socket.on('booking:new', (request: BookingRequest) => {
      console.log('📋 New booking request:', request);
      store.dispatch(showBookingRequest(request));
      
      // Add notification
      const notification: AppNotification = {
        id: Date.now().toString(),
        title: 'New Booking Request! 🎉',
        body: `${request.serviceName} from ${request.customerName}`,
        type: 'booking_request',
        data: { bookingId: request.id },
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      store.dispatch(addNotification(notification));
    });

    this.socket.on('booking:cancelled', (data: { bookingId: string; reason: string }) => {
      console.log('❌ Booking cancelled:', data);
      
      const notification: AppNotification = {
        id: Date.now().toString(),
        title: 'Booking Cancelled',
        body: `Booking ${data.bookingId} was cancelled. Reason: ${data.reason}`,
        type: 'booking_cancelled',
        data: { bookingId: data.bookingId },
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      store.dispatch(addNotification(notification));
    });

    // Chat events
    this.socket.on('chat:message', (message: ChatMessage) => {
      console.log('💬 New chat message:', message);
      store.dispatch(addMessage(message));
      
      if (message.senderType === 'customer') {
        const notification: AppNotification = {
          id: Date.now().toString(),
          title: 'New Message',
          body: message.message,
          type: 'chat_message',
          data: { bookingId: message.bookingId },
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        store.dispatch(addNotification(notification));
      }
    });
  }

  // Emit events
  goOnline(vendorId: string, location: any) {
    if (this.socket && this.isConnected) {
      this.socket.emit('vendor:online', { vendorId, location });
    }
  }

  goOffline(vendorId: string) {
    if (this.socket && this.isConnected) {
      this.socket.emit('vendor:offline', { vendorId });
    }
  }

  acceptBooking(bookingId: string, vendorId: string) {
    if (this.socket && this.isConnected) {
      this.socket.emit('booking:accept', { bookingId, vendorId });
    }
  }

  rejectBooking(bookingId: string, vendorId: string, reason?: string) {
    if (this.socket && this.isConnected) {
      this.socket.emit('booking:reject', { bookingId, vendorId, reason });
    }
  }

  updateBookingStatus(bookingId: string, status: string, location?: any) {
    if (this.socket && this.isConnected) {
      this.socket.emit('booking:status_update', { bookingId, status, location });
    }
  }

  sendMessage(message: ChatMessage) {
    if (this.socket && this.isConnected) {
      this.socket.emit('chat:send_message', message);
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
      console.log('🔌 Socket disconnected');
    }
  }

  isSocketConnected() {
    return this.isConnected;
  }
}

export default new SocketService();
