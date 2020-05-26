import * as Linking from 'expo-linking';

export default {
    prefixes: [Linking.makeUrl('/')],
    config: {
        Root: {
            path: 'root',
            screens: {
                Home: 'home',
                Orders: 'orders',
                Cart: 'cart',
                CreateOrder: 'createOrder',
                ConfirmOrder: 'confirmOrder',
                Links: 'links',
                Settings: 'settings',
            },
        },
    },
};
