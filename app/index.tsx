import React, { useState } from "react";
import { View, Text, SafeAreaView, StatusBar, ScrollView } from "react-native";
import { Image } from "expo-image";
import {
  Search,
  MapPin,
  Heart,
  User,
  Compass,
  BookMarked,
} from "lucide-react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

import PropertyGrid from "../components/PropertyGrid";
import SearchFilters from "../components/SearchFilters";

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState("explore");

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View className="px-4 pt-2 pb-2 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=100&q=80",
            }}
            style={{ width: 32, height: 32 }}
            className="rounded-md"
          />
          <Text className="text-2xl font-bold text-rose-500">airbnb</Text>
          <TouchableOpacity className="p-2 rounded-full bg-gray-100">
            <User size={20} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search and Filters */}
      <SearchFilters />

      {/* Main Content */}
      <ScrollView
        className="flex-1 bg-white"
        showsVerticalScrollIndicator={false}
      >
        <PropertyGrid />
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="flex-row items-center justify-around py-3 bg-white border-t border-gray-200">
        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("explore")}
        >
          <Compass
            size={24}
            color={activeTab === "explore" ? "#f43f5e" : "#71717a"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "explore" ? "text-rose-500 font-medium" : "text-gray-500"}`}
          >
            Explore
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("saved")}
        >
          <Heart
            size={24}
            color={activeTab === "saved" ? "#f43f5e" : "#71717a"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "saved" ? "text-rose-500 font-medium" : "text-gray-500"}`}
          >
            Saved
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("trips")}
        >
          <BookMarked
            size={24}
            color={activeTab === "trips" ? "#f43f5e" : "#71717a"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "trips" ? "text-rose-500 font-medium" : "text-gray-500"}`}
          >
            Trips
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="items-center"
          onPress={() => setActiveTab("profile")}
        >
          <User
            size={24}
            color={activeTab === "profile" ? "#f43f5e" : "#71717a"}
          />
          <Text
            className={`text-xs mt-1 ${activeTab === "profile" ? "text-rose-500 font-medium" : "text-gray-500"}`}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
