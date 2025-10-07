import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{headerShown:false,
                tabBarActiveTintColor: 'black',
                tabBarInactiveTintColor: 'red'

    }}>
        <Tabs.Screen
            name="index"
            options={{
                title:"Home",
                tabBarIcon:()=>(
                <Ionicons
                    name="home"
                    size={32 }
                    color={"black"}
                />)
            }}
        />

            <Tabs.Screen
            name="about"
            options={{
                title:"about",
                tabBarIcon:()=>(
                <Ionicons
                    name="globe"
                    size={32 }
                    color={"black"}
                />
            )
            }}
        />
    </Tabs>
  )
}

export default TabsLayout

const styles = StyleSheet.create({})