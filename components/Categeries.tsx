import React from "react";
import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const categories = [
  { id: 1, name: "Sofa", icon: "sofa", color: "#000000" },
  { id: 2, name: "TV", icon: "television", color: "#000000" },
  { id: 3, name: "Chair", icon: "seat-outline", color: "#000000" },
  { id: 4, name: "Beds", icon: "bed", color: "#000000" },
  { id: 5, name: "Lamp", icon: "floor-lamp", color: "#000000" },
  { id: 6, name: "Lamp", icon: "floor-lamp", color: "#000000" },
  { id: 7, name: "Lamp", icon: "floor-lamp", color: "#000000" },
  { id: 8, name: "Lamp", icon: "floor-lamp", color: "#000000" },
  { id: 9, name: "Lamp", icon: "floor-lamp", color: "#000000" },
];

const Categories = () => {
  return (
    <View className="mt-5">
      <Text className="text-lg font-semibold text-gray-800 mb-3 px-5">
        Popular Categories
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {categories.map((item) => (
          <TouchableOpacity
            key={item.id}
            className="items-center mr-4"
            activeOpacity={0.7}
          >
            <View
              className="w-16 h-16 rounded-2xl justify-center items-center "
              
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={30}
                color={item.color}
              />
            </View>
            <Text className="text-gray-700 text-sm mt-2 font-medium">
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default Categories;
