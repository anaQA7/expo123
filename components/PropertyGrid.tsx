import React from "react";
import { View, FlatList, Text, Dimensions } from "react-native";
import PropertyCard from "./PropertyCard";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  image: string;
}

interface PropertyGridProps {
  properties?: Property[];
  onSelectProperty?: (property: Property) => void;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties = [
    {
      id: "1",
      title: "Cozy Beachfront Villa",
      location: "Malibu, CA",
      price: 250,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
    },
    {
      id: "2",
      title: "Modern Downtown Loft",
      location: "New York, NY",
      price: 175,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80",
    },
    {
      id: "3",
      title: "Mountain Retreat Cabin",
      location: "Aspen, CO",
      price: 320,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=500&q=80",
    },
    {
      id: "4",
      title: "Lakeside Cottage",
      location: "Lake Tahoe, CA",
      price: 195,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=500&q=80",
    },
    {
      id: "5",
      title: "Luxury Penthouse",
      location: "Miami, FL",
      price: 450,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&q=80",
    },
    {
      id: "6",
      title: "Rustic Farmhouse",
      location: "Nashville, TN",
      price: 210,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1505916349660-8d91a99c3e23?w=500&q=80",
    },
  ],
  onSelectProperty = () => {},
}) => {
  const screenWidth = Dimensions.get("window").width;
  const numColumns = 2;
  const cardWidth = screenWidth / numColumns - 16; // 16 for padding

  const renderItem = ({ item }: { item: Property }) => (
    <PropertyCard
      property={item}
      onPress={() => onSelectProperty(item)}
      width={cardWidth}
    />
  );

  return (
    <View className="flex-1 bg-white">
      {properties.length > 0 ? (
        <FlatList
          data={properties}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={{ padding: 8 }}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 16,
          }}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-500 text-lg">No properties found</Text>
        </View>
      )}
    </View>
  );
};

export default PropertyGrid;
