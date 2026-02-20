module.exports = {
  expo: {
    name: "CarRegion",
    slug: "carregion",
    icon: "./assets/images/carregion.png",
    version: "5.5",
    orientation: "portrait",
    userInterfaceStyle: "automatic",
    scheme: ["com.carregion.carregion", "carregion"],
    jsEngine: "hermes",
    newArchEnabled: true,
    splash: {
      backgroundColor: "#0D0B21",
      image: "./assets/images/carregion-splash-screen.png",
      resizeMode: "contain",
      dark: {
        backgroundColor: "#0D0B21",
        image: "./assets/images/carregion-splash-screen.png",
        resizeMode: "contain",
      },
    },
    plugins: [
      [
        "onesignal-expo-plugin",
        {
          mode: "production",
        },
      ],
      [
        "expo-build-properties",
        {
          ios: {
            deploymentTarget: "16.0",
          },
          android: {
            enableProguardInReleaseBuilds: true,
            extraProguardRules: "-keep public class com.horcrux.svg.** {*;}",
            allowBackup: false,
            enableMinifyInReleaseBuilds: true,
          },
        },
      ],
      "@rnmapbox/maps",
      [
        "@reactvision/react-viro",
        {
          android: {
            xRMode: "AR",
          },
          ios: {
            cameraUsagePermission: "......",
            savephotosPermission: ".......",
          },
        },
      ],
      [
        "expo-image-picker",
        {
          photosPermission: "....",
        },
      ],
      ["expo-apple-authentication"],
      [
        "expo-notifications",
        {
          icon: "./assets/notification/ic_stat_onesignal_default.png",
          color: "#ffffff",
          defaultChannel: "default",
          enableBackgroundRemoteNotifications: false,
        },
      ],
      [
        "expo-location",
        {
          locationWhenInUsePermission: "....",
        },
      ],
      [
        "react-native-edge-to-edge",
        {
          android: {
            parentTheme: "Default",
            enforceNavigationBarContrast: false,
          },
        },
      ],
      "expo-font",
      "expo-secure-store",
      [
        "expo-camera",
        {
          microphonePermission: "....",
          cameraPermission: "...",
          recordAudioAndroid: true,
        },
      ],
      "react-native-compressor",
      "expo-localization",
      [
        "@sentry/react-native/expo",
        {
          url: "https://sentry.io/",
          project: "react-native",
          organization: "carregion-1h",
        },
      ],
      [
        "expo-video",
        {
          supportsBackgroundPlayback: false,
          supportsPictureInPicture: false,
        },
      ],
    ],
    assetBundlePatterns: ["**/*"],
    ios: {
      buildNumber: "11",
      supportsTablet: false,
      icon: "./assets/images/carregionicon.png",
      bundleIdentifier: "com.carregion.carregion",
      usesAppleSignIn: true,
      infoPlist: {
        NSLocationWhenInUseUsageDescription: "some_info_goes_here",
        NSPhotoLibraryAddUsageDescription: "some_info_goes_here",
        ITSAppUsesNonExemptEncryption: false,
        NSMicrophoneUsageDescription: "some_info_goes_here.",
        NSCameraUsageDescription: "some_info_goes_here.",
        NSPhotoLibraryUsageDescription: "some_info_goes_here.",
        UIBackgroundModes: ["remote-notification"],
      },
      userInterfaceStyle: "automatic",
      runtimeVersion: {
        policy: "appVersion",
      },
      entitlements: {
        "aps-environment": "production",
        "com.apple.security.application-groups": [
          "group.com.carregion.carregion.onesignal",
        ],
      },
    },
    android: {
      versionCode: 39,
      edgeToEdgeEnabled: true,
      userInterfaceStyle: "automatic",
      package: "com.carregion.carregion",
      permissions: [
        "android.permission.ACCESS_COARSE_LOCATION",
        "android.permission.ACCESS_FINE_LOCATION",
        "android.permission.CAMERA",
        "android.permission.NOTIFICATIONS",
        "android.permission.RECORD_AUDIO",
      ],
      runtimeVersion: "1.0.0",
    },
    extra: {
      eas: {
        build: {
          experimental: {
            ios: {
              appExtensions: [
                {
                  targetName: "OneSignalNotificationServiceExtension",
                  bundleIdentifier:
                    "com.carregion.carregion.OneSignalNotificationServiceExtension",
                  entitlements: {
                    "com.apple.security.application-groups": [
                      "group.com.carregion.carregion.onesignal",
                    ],
                  },
                },
              ],
            },
          },
        },
        projectId: "some_project_id",
      },
      oneSignalAppId: "some_id",
    },
    runtimeVersion: {
      policy: "appVersion",
    },
    updates: {
      url: "https://u.expo.dev/some_project_id",
    },
  },
};
