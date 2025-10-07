import "../../global.css";
import React from "react";
import { View, Text, ScrollView } from "react-native";
import Navbar from "../../components/Navbar";
import Header from "@/components/Hero";
import Categeries from "@/components/Categeries";
import NewArrival from "@/components/NewArrival";

const Index = () => {
  return (
    <View className="flex-1 bg-white">
      <Navbar />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Components */}
        <Header />
        <Categeries/>
        <NewArrival/>
        {/* DupliCate */}
        <NewArrival/>
        <NewArrival/>
      </ScrollView>
    </View>
  );
};

export default Index;
