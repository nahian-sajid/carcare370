module.exports = {
    preset: "jest-expo",
    setupFiles: ["<rootDir>/jest.setup.js"],
    moduleNameMapper: {
      "^@/(.*)$": "<rootDir>/$1",
    },
    transformIgnorePatterns: [
      "node_modules/(?!(expo|@expo|expo-camera|expo-image-picker|expo-image-manipulator|expo-modules-core|@expo/vector-icons|@react-native|react-native|react-native-vector-icons|react-navigation)/)",
    ],
    testPathIgnorePatterns: ["<rootDir>/app-example/"], 
  };
  
  
  