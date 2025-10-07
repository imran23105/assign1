import { View, Text, Image } from 'react-native';
import React from 'react';

const Hero = () => {
  return (
    <View className="w-full bg-white relative p-1">
      {/* Banner Image */}
      <Image
        source={{
          uri: 'https://media.designcafe.com/wp-content/uploads/2021/12/27144355/design-cafe-modular-furniture-benefits.jpg',
        }}
        className="w-full h-[300px] "
        resizeMode="cover"
      />

      {/* Overlay Text Section */}
      <View className="px-5 py-4 absolute left-[110px]  flex justify-center">
        <Text className="text-2xl font-semibold text-gray-900">
          Perfect <Text className="text-indigo-600">Furniture</Text>
        </Text>
        <Text className="text-gray-500 text-sm mt-1">
          For your dream home
        </Text>

        <View className="mt-3 bg-orange-500 self-start rounded-full px-4 py-1.5">
          <Text className="text-white font-medium text-sm">UPTO 25% OFF</Text>
        </View>
      </View>
    </View>
  );
};

export default Hero;
