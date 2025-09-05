import Welcome from './components/welcome/Welcome.vue';
import Chat from './components/chat/Chat.vue';

export const routes = [
    {
        path: '/',
        component: Welcome
    },
    {
        path: '/room/:roomId',
        component: Chat
    },
];
