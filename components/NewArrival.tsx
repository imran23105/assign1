import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

const NewArrival = () => {
  const products = [
    {
      id: 1,
      title: "Stylish Sofa",
      price: "₹19,499",
      rating: "4.8",
      image:
        "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 2,
      title: "Comfort Bed",
      price: "₹24,999",
      rating: "4.6",
      image:
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 3,
      title: "Modern Chair",
      price: "₹7,999",
      rating: "4.5",
      image:
        "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
     {
      id: 4,
      title: "Modern Chair",
      price: "₹7,999",
      rating: "4.5",
      image:
        "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  return (
    <View className="mt-5">
      <Text className="text-lg font-semibold text-gray-800 mb-3 px-5 mt-6">
        New Arrivals
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {products.map((item) => (
          <View
            key={item.id}
            className="bg-white rounded-2xl p-3 mr-4 w-40 shadow-sm border border-gray-100"
          >
            <Image
              source={{ uri: item.image }}
              className="w-full h-28 rounded-xl mb-2"
              resizeMode="cover"
            />
            <Text className="text-sm text-gray-800 font-medium">
              {item.title}
            </Text>

            <View className="flex-row items-center mt-1">
              <Ionicons name="star" size={14} color="#F59E0B" />
              <Text className="text-xs text-gray-500 ml-1">{item.rating}</Text>
            </View>
            <View className="flex-row justify-between items-center mt-2">
              <Text className="text-gray-900 font-semibold">{item.price}</Text>
              <TouchableOpacity className="bg-red-700 rounded-full p-1">
                <Ionicons name="add" size={18} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NewArrival;
