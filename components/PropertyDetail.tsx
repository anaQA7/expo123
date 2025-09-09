import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import {
  Heart,
  Star,
  MapPin,
  Share,
  ChevronLeft,
  Calendar,
  Users,
  Wifi,
  Tv,
  Car,
  Coffee,
  Utensils,
  Snowflake,
} from "lucide-react-native";
import { useRouter } from "expo-router";

interface PropertyDetailProps {
  id?: string;
  title?: string;
  location?: string;
  price?: number;
  rating?: number;
  reviews?: number;
  host?: {
    name: string;
    image: string;
    isSuperhost?: boolean;
  };
  images?: string[];
  description?: string;
  amenities?: string[];
  bedrooms?: number;
  bathrooms?: number;
  maxGuests?: number;
}

const PropertyDetail = ({
  id = "1",
  title = "Luxury Beachfront Villa with Stunning Ocean Views",
  location = "Malibu, California",
  price = 350,
  rating = 4.92,
  reviews = 128,
  host = {
    name: "Sarah Johnson",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    isSuperhost: true,
  },
  images = [
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
  ],
  description = "Experience luxury living in this stunning beachfront villa with panoramic ocean views. This spacious property features modern amenities, a private pool, and direct beach access. Perfect for a relaxing getaway or entertaining friends and family.",
  amenities = [
    "Wifi",
    "TV",
    "Kitchen",
    "Free parking",
    "Pool",
    "Air conditioning",
  ],
  bedrooms = 4,
  bathrooms = 3,
  maxGuests = 8,
}: PropertyDetailProps) => {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const windowWidth = Dimensions.get("window").width;

  const handleGoBack = () => {
    router.back();
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const renderAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi":
        return <Wifi size={20} color="#333" />;
      case "tv":
        return <Tv size={20} color="#333" />;
      case "free parking":
        return <Car size={20} color="#333" />;
      case "kitchen":
        return <Utensils size={20} color="#333" />;
      case "air conditioning":
        return <Snowflake size={20} color="#333" />;
      default:
        return <Coffee size={20} color="#333" />;
    }
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header with back button and share/favorite */}
      <View className="absolute top-12 left-0 right-0 z-10 flex-row justify-between px-4">
        <TouchableOpacity
          onPress={handleGoBack}
          className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
        >
          <ChevronLeft size={24} color="#333" />
        </TouchableOpacity>

        <View className="flex-row">
          <TouchableOpacity className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm mr-2">
            <Share size={20} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={toggleFavorite}
            className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
          >
            <Heart
              size={20}
              color={isFavorite ? "#FF385C" : "#333"}
              fill={isFavorite ? "#FF385C" : "none"}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View className="relative">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const newIndex = Math.floor(
                event.nativeEvent.contentOffset.x / windowWidth,
              );
              setSelectedImageIndex(newIndex);
            }}
          >
            {images.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                style={{ width: windowWidth, height: 300 }}
                contentFit="cover"
              />
            ))}
          </ScrollView>

          {/* Image pagination dots */}
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center">
            {images.map((_, index) => (
              <View
                key={index}
                className={`h-2 w-2 rounded-full mx-1 ${selectedImageIndex === index ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </View>
        </View>

        {/* Property Details */}
        <View className="px-4 py-5">
          <Text className="text-2xl font-bold">{title}</Text>

          <View className="flex-row items-center mt-2">
            <Star size={18} color="#FF385C" fill="#FF385C" />
            <Text className="ml-1 font-semibold">{rating}</Text>
            <Text className="ml-1 text-gray-600">({reviews} reviews)</Text>
            <View className="flex-row items-center ml-4">
              <MapPin size={16} color="#666" />
              <Text className="ml-1 text-gray-600">{location}</Text>
            </View>
          </View>

          {/* Host info */}
          <View className="flex-row items-center justify-between mt-6 pb-6 border-b border-gray-200">
            <View className="flex-row items-center">
              <Image
                source={{ uri: host.image }}
                style={{ width: 50, height: 50, borderRadius: 25 }}
                contentFit="cover"
              />
              <View className="ml-3">
                <Text className="text-lg font-semibold">
                  Hosted by {host.name}
                </Text>
                {host.isSuperhost && (
                  <View className="flex-row items-center">
                    <Text className="text-sm text-gray-600">Superhost</Text>
                    <View className="ml-2 px-2 py-0.5 bg-gray-100 rounded-full">
                      <Star size={12} color="#FF385C" fill="#FF385C" />
                    </View>
                  </View>
                )}
              </View>
            </View>
          </View>

          {/* Property features */}
          <View className="py-6 border-b border-gray-200">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Users size={24} color="#333" />
                <View className="ml-3">
                  <Text className="text-lg font-semibold">
                    {maxGuests} guests
                  </Text>
                  <Text className="text-gray-600">
                    {bedrooms} bedrooms · {bathrooms} bathrooms
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Description */}
          <View className="py-6 border-b border-gray-200">
            <Text className="text-lg font-semibold mb-2">About this place</Text>
            <Text className="text-gray-700 leading-6">{description}</Text>
          </View>

          {/* Amenities */}
          <View className="py-6 border-b border-gray-200">
            <Text className="text-lg font-semibold mb-4">
              What this place offers
            </Text>
            <View className="flex-row flex-wrap">
              {amenities.map((amenity, index) => (
                <View key={index} className="w-1/2 flex-row items-center mb-4">
                  {renderAmenityIcon(amenity)}
                  <Text className="ml-3 text-gray-700">{amenity}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Calendar */}
          <View className="py-6 border-b border-gray-200">
            <Text className="text-lg font-semibold mb-4">Availability</Text>
            <TouchableOpacity className="flex-row items-center justify-between bg-gray-100 p-4 rounded-lg">
              <View className="flex-row items-center">
                <Calendar size={24} color="#333" />
                <Text className="ml-3 text-gray-700">Check availability</Text>
              </View>
              <Text className="text-blue-500">View calendar</Text>
            </TouchableOpacity>
          </View>

          {/* Map location */}
          <View className="py-6 border-b border-gray-200">
            <Text className="text-lg font-semibold mb-4">Location</Text>
            <View className="h-40 bg-gray-200 rounded-lg items-center justify-center">
              <MapPin size={32} color="#666" />
              <Text className="mt-2 text-gray-600">{location}</Text>
              <Text className="text-blue-500 mt-2">View on map</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Booking bar */}
      <View className="px-4 py-4 border-t border-gray-200 bg-white flex-row items-center justify-between">
        <View>
          <Text className="text-lg font-bold">
            ${price} <Text className="font-normal">night</Text>
          </Text>
          <View className="flex-row items-center">
            <Star size={14} color="#FF385C" fill="#FF385C" />
            <Text className="ml-1 text-sm">
              {rating} · {reviews} reviews
            </Text>
          </View>
        </View>
        <TouchableOpacity className="bg-[#FF385C] px-6 py-3 rounded-lg">
          <Text className="text-white font-semibold">Reserve</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PropertyDetail;
