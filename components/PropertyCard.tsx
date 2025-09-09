import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star } from "lucide-react-native";
import { useRouter } from "expo-router";

interface PropertyCardProps {
  id?: string;
  imageUrl?: string;
  location?: string;
  title?: string;
  price?: number;
  rating?: number;
  superhost?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  id = "1",
  imageUrl = "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&q=80",
  location = "San Francisco, CA",
  title = "Cozy apartment with city view",
  price = 120,
  rating = 4.8,
  superhost = true,
}) => {
  const router = useRouter();

  const handlePress = () => {
    // Navigate to property detail view
    router.push(`/property/${id}`);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="w-[180px] h-[220px] bg-white rounded-xl overflow-hidden shadow-sm mb-4"
    >
      <View className="relative">
        <Image
          source={{ uri: imageUrl }}
          className="w-full h-[120px]"
          contentFit="cover"
        />
        {superhost && (
          <View className="absolute top-2 left-2 bg-white px-2 py-1 rounded-full">
            <Text className="text-xs font-semibold">Superhost</Text>
          </View>
        )}
      </View>

      <View className="p-2">
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-xs font-medium text-gray-700">{location}</Text>
          <View className="flex-row items-center">
            <Star size={12} color="#FF5A5F" fill="#FF5A5F" />
            <Text className="text-xs ml-1">{rating}</Text>
          </View>
        </View>

        <Text className="text-sm font-medium mb-1" numberOfLines={2}>
          {title}
        </Text>

        <Text className="text-sm font-semibold">
          ${price} <Text className="font-normal">night</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default PropertyCard;
