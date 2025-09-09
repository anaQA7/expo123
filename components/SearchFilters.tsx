import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { Search, X, Calendar, MapPin, Sliders } from "lucide-react-native";
import { TextInput } from "react-native";

interface FilterOption {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface SearchFiltersProps {
  onSearch?: (searchTerm: string) => void;
  onFilterChange?: (filterType: string, value: any) => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({
  onSearch = () => {},
  onFilterChange = () => {},
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const filterOptions: FilterOption[] = [
    {
      id: "location",
      name: "Location",
      icon: <MapPin size={18} color="#000" />,
    },
    { id: "dates", name: "Dates", icon: <Calendar size={18} color="#000" /> },
    { id: "price", name: "Price", icon: <Text className="font-bold">$</Text> },
    { id: "type", name: "Type", icon: <Sliders size={18} color="#000" /> },
  ];

  const handleSearch = () => {
    onSearch(searchTerm);
  };

  const openFilterModal = (filterId: string) => {
    setActiveFilter(filterId);
    setModalVisible(true);
  };

  const closeFilterModal = () => {
    setModalVisible(false);
    setActiveFilter(null);
  };

  const renderFilterContent = () => {
    switch (activeFilter) {
      case "location":
        return (
          <View className="p-4">
            <Text className="text-lg font-bold mb-4">Choose location</Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-2 mb-2"
              placeholder="Search destinations"
            />
            <View className="mt-2">
              <Text className="font-bold mb-2">Popular destinations</Text>
              {[
                "New York",
                "Los Angeles",
                "Miami",
                "Chicago",
                "San Francisco",
              ].map((city) => (
                <TouchableOpacity
                  key={city}
                  className="py-2"
                  onPress={() => {
                    onFilterChange("location", city);
                    closeFilterModal();
                  }}
                >
                  <Text>{city}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      case "dates":
        return (
          <View className="p-4">
            <Text className="text-lg font-bold mb-4">Select dates</Text>
            <Text className="mb-4">
              Calendar placeholder - would integrate with a date picker
              component
            </Text>
            <View className="flex-row justify-between mb-4">
              <View className="border border-gray-300 rounded-lg p-2 flex-1 mr-2">
                <Text className="text-gray-500">Check in</Text>
                <Text>Add date</Text>
              </View>
              <View className="border border-gray-300 rounded-lg p-2 flex-1 ml-2">
                <Text className="text-gray-500">Check out</Text>
                <Text>Add date</Text>
              </View>
            </View>
            <TouchableOpacity
              className="bg-black py-3 rounded-lg items-center"
              onPress={() => {
                onFilterChange("dates", { checkIn: "TBD", checkOut: "TBD" });
                closeFilterModal();
              }}
            >
              <Text className="text-white font-bold">Apply</Text>
            </TouchableOpacity>
          </View>
        );
      case "price":
        return (
          <View className="p-4">
            <Text className="text-lg font-bold mb-4">Price range</Text>
            <Text className="mb-4">
              Price slider placeholder - would integrate with a range slider
              component
            </Text>
            <View className="flex-row justify-between mb-4">
              <View className="border border-gray-300 rounded-lg p-2 flex-1 mr-2">
                <Text className="text-gray-500">Min price</Text>
                <Text>$0</Text>
              </View>
              <View className="border border-gray-300 rounded-lg p-2 flex-1 ml-2">
                <Text className="text-gray-500">Max price</Text>
                <Text>$1000+</Text>
              </View>
            </View>
            <TouchableOpacity
              className="bg-black py-3 rounded-lg items-center"
              onPress={() => {
                onFilterChange("price", { min: 0, max: 1000 });
                closeFilterModal();
              }}
            >
              <Text className="text-white font-bold">Apply</Text>
            </TouchableOpacity>
          </View>
        );
      case "type":
        return (
          <View className="p-4">
            <Text className="text-lg font-bold mb-4">Property type</Text>
            <View className="flex-row flex-wrap">
              {[
                "House",
                "Apartment",
                "Guesthouse",
                "Hotel",
                "Cabin",
                "Beach house",
              ].map((type) => (
                <TouchableOpacity
                  key={type}
                  className="border border-gray-300 rounded-lg p-3 m-1"
                  onPress={() => {
                    onFilterChange("type", type);
                    closeFilterModal();
                  }}
                >
                  <Text>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View className="bg-white w-full">
      {/* Search Bar */}
      <View className="flex-row items-center px-4 py-2 border-b border-gray-200">
        <View className="flex-row items-center flex-1 bg-gray-100 rounded-full px-3 py-2">
          <Search size={20} color="#666" />
          <TextInput
            className="flex-1 ml-2"
            placeholder="Where to?"
            value={searchTerm}
            onChangeText={setSearchTerm}
            onSubmitEditing={handleSearch}
          />
        </View>
      </View>

      {/* Filter Options */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="py-2"
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {filterOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            className="mr-4 px-4 py-2 border border-gray-300 rounded-full flex-row items-center"
            onPress={() => openFilterModal(option.id)}
          >
            <View className="mr-2">{option.icon}</View>
            <Text>{option.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeFilterModal}
      >
        <View className="flex-1 justify-end bg-black bg-opacity-50">
          <View className="bg-white rounded-t-3xl">
            <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
              <Text className="text-lg font-bold">
                {activeFilter
                  ? filterOptions.find((opt) => opt.id === activeFilter)?.name
                  : "Filter"}
              </Text>
              <Pressable onPress={closeFilterModal}>
                <X size={24} color="#000" />
              </Pressable>
            </View>
            {renderFilterContent()}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SearchFilters;
