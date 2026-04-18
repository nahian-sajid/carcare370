jest.mock("expo-camera", () => ({
    Camera: {
      requestCameraPermissionsAsync: jest.fn(() =>
        Promise.resolve({ status: "granted" })
      ),
    },
  }));
  
  jest.mock("expo-image-picker", () => ({
    launchCameraAsync: jest.fn(() =>
      Promise.resolve({
        canceled: true,
        assets: [],
      })
    ),
  }));
  
  jest.mock("expo-image-manipulator", () => ({
    manipulateAsync: jest.fn(() =>
      Promise.resolve({
        base64: "mocked_base64_image_string",
      })
    ),
  }));
  