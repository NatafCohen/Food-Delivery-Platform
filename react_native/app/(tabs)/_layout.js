import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ tabBarActiveTintColor: '#00c2e8' ,headerShown: false }}>
            <Tabs.Screen 
                name="index" 
                options={{ 
                    title: 'Home',
                    tabBarLabel: 'Restaurants',
                }} 
            />
            <Tabs.Screen 
                name="profile" 
                options={{ 
                    title: 'My Profile',
                    tabBarLabel: 'Profile',
                }} 
            />
        </Tabs>
    );
}