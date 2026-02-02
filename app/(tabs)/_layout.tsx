import { Tabs } from "expo-router";
import React from "react";

const TabLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen name="Home" />
      <Tabs.Screen name="Explore" />
      <Tabs.Screen name="Favorite" />
      <Tabs.Screen name="Profile" />
    </Tabs>
  );
};

export default TabLayout;
